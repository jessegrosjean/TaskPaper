import chai from 'chai';
import type { Disposable } from 'event-kit';
import { Outline } from 'birch-outline/src/outline';
import type { Item } from 'birch-outline/src/item';
import type { ItemSnapshot } from 'birch-outline/src/automation';
import { OutlineEditor } from '../src/outline-editor';
import { StyleSheet } from '../src/style-sheet';
import Birch from '../src/birch';
import { EditorAutomation, editorContext } from '../src/automation';
import type { EditorContext, EditorState } from '../src/automation';
const should = chai.should();

const { ErrorCode } = EditorAutomation;

const content = [
  'Inbox:',
  '\t- buy milk @today',
  '\t- call bob',
  'Work:',
  '\t- write report @done',
  '\tMeetings:',
  '\t\t- standup @today',
].join('\n');

interface Response {
  result?: Record<string, unknown>;
  error?: { code: number; message: string };
}

describe('Editor automation', function() {
  let outline: Outline;
  let editor: OutlineEditor;
  let context: EditorContext;

  const send = (method: string, params: unknown = {}, ctx: object = context): Response =>
    JSON.parse(EditorAutomation.dispatch(method, params, ctx));

  const ok = <T = Record<string, unknown>>(method: string, params?: unknown, ctx?: object): T => {
    const response = send(method, params, ctx);
    should.not.exist(response.error, JSON.stringify(response.error));
    return response.result as T;
  };

  const fails = (method: string, params: unknown, code: number, ctx?: object): string => {
    const response = send(method, params, ctx);
    should.exist(response.error, `expected ${method} to fail`);
    response.error!.code.should.equal(code, response.error!.message);
    return response.error!.message;
  };

  const item = (query: string): Item => {
    const matches = outline.evaluateItemPath(query);
    matches.length.should.equal(1, `${query} should match one item`);
    return matches[0];
  };

  const texts = (items: ItemSnapshot[]) => items.map((each) => each.text);

  beforeEach(function() {
    outline = Outline.createTaskPaperOutline(content);
    editor = new OutlineEditor(outline, new StyleSheet(''));
    OutlineEditor.addOutlineEditor(editor);
    context = editorContext(editor, { now: new Date(2026, 9, 12) });
  });

  afterEach(function() {
    Birch.preferences.set('BIncludeDateWhenTaggingDone', undefined);
    Birch.preferences.set('BMaintainHoistedItemWhenFiltering', undefined);
    editor.destroy();
    outline.destroy();
    Outline.outlines.length.should.equal(0);
    OutlineEditor.outlineEditors.length.should.equal(0);
  });

  describe('Registry', function() {
    it('describes editor methods with editor scope', function() {
      const editorMethods = EditorAutomation.describe().filter((each) => each.scope === 'editor').map((each) => each.name).sort();
      editorMethods.should.eql(['command.list', 'command.perform', 'editor.evaluateScript', 'editor.get', 'editor.update']);
      for (const each of EditorAutomation.describe().filter((each) => each.scope === 'editor')) {
        should.exist(each.params.properties.document);
      }
    });

    it('refuses editor methods without an editor', function() {
      fails('editor.get', {}, ErrorCode.Unsupported, { outline }).should.contain('only runs in the app');
    });

    it('still runs outline methods', () => ok<{ total: number }>('items.find', { type: 'task' }).total.should.equal(4));

    it('dispatches for an editor', function() {
      JSON.parse(EditorAutomation.dispatchForEditor(editor, 'editor.get', '{}')).result.filter.should.equal('');
    });
  });

  describe('editor.get', function() {
    it('reports the initial state', function() {
      editor.moveSelectionToItems(item('//milk'), 2);
      const state = ok<EditorState>('editor.get');
      should.equal(state.hoisted, null);
      should.equal(state.focused, null);
      state.filter.should.equal('');
      texts(state.selection.items).should.eql(['buy milk']);
      state.selection.start!.should.eql({ item: item('//milk').id, offset: 2 });
      state.selection.text.should.equal('');
      state.displayedCount.should.equal(7);
    });

    it('reports selected text', function() {
      editor.moveSelectionToItems(item('//milk'), 6, item('//milk'), 2);
      ok<EditorState>('editor.get').selection.text.should.equal('buy ');
    });
  });

  describe('editor.update', function() {
    it('hoists and unhoists', function() {
      ok<EditorState>('editor.update', { hoist: '/Work' }).hoisted!.text.should.equal('Work');
      editor.hoistedItem.should.equal(item('/Work'));
      should.equal(ok<EditorState>('editor.update', { hoist: null }).hoisted, null);
      editor.hoistedItem.isOutlineRoot.should.equal(true);
    });

    it('focuses and returns home', function() {
      ok<EditorState>('editor.update', { focus: '/Inbox' }).focused!.text.should.equal('Inbox');
      editor.focusedItem!.should.equal(item('/Inbox'));
      should.equal(ok<EditorState>('editor.update', { focus: null }).focused, null);
    });

    it('focuses and filters together', function() {
      const state = ok<EditorState>('editor.update', { focus: '/Work', filter: '//@done' });
      state.focused!.text.should.equal('Work');
      state.filter.should.equal('//@done');
    });

    it('resets focus when filtering alone, like the app', function() {
      ok('editor.update', { focus: '/Work' });
      should.equal(ok<EditorState>('editor.update', { filter: '//@done' }).focused, null);
    });

    it('keeps focus when filtering if the app is set to', function() {
      Birch.preferences.set('BMaintainHoistedItemWhenFiltering', true);
      ok('editor.update', { focus: '/Work' });
      ok<EditorState>('editor.update', { filter: '//@done' }).focused!.text.should.equal('Work');
    });

    it('unhoists to focus outside the hoisted item', function() {
      ok('editor.update', { hoist: '/Work' });
      ok<EditorState>('editor.update', { focus: '/Inbox' }).focused!.text.should.equal('Inbox');
      editor.hoistedItem.isOutlineRoot.should.equal(true);
    });

    it('sets and clears the filter', function() {
      ok<EditorState>('editor.update', { filter: '//@today' }).filter.should.equal('//@today');
      editor.isDisplayed(item('//bob')).should.equal(false);
      ok<EditorState>('editor.update', { filter: null }).filter.should.equal('');
      editor.isDisplayed(item('//bob')).should.equal(true);
    });

    it('rejects an invalid filter without changing anything', function() {
      fails('editor.update', { hoist: '/Work', filter: '//(' }, ErrorCode.InvalidQuery);
      editor.hoistedItem.isOutlineRoot.should.equal(true);
      editor.itemPathFilter.should.equal('');
    });

    it('expands and collapses items', function() {
      ok('editor.update', { collapse: ['/Work'] });
      editor.isExpanded(item('/Work')).should.equal(false);
      ok('editor.update', { expand: ['/Work'] });
      editor.isExpanded(item('/Work')).should.equal(true);
    });

    it('collapses completely', function() {
      ok('editor.update', { collapse: ['/Work'], completely: true });
      editor.isExpanded(item('//Meetings')).should.equal(false);
    });

    it('sets the expansion level', function() {
      ok('editor.update', { expansionLevel: 1 });
      editor.isExpanded(item('/Inbox')).should.equal(false);
      ok('editor.update', { expansionLevel: 3 });
      editor.isExpanded(item('//Meetings')).should.equal(true);
    });

    it('selects items from first to last', function() {
      const state = ok<EditorState>('editor.update', { select: ['//bob', '//milk'] });
      texts(state.selection.items).should.eql(['buy milk', 'call bob']);
    });

    it('reveals selected items', function() {
      ok('editor.update', { collapse: ['/Work'], completely: true });
      ok<EditorState>('editor.update', { select: ['//standup'] }).selection.items.length.should.equal(1);
      editor.isDisplayed(item('//standup')).should.equal(true);
    });

    it('reveals selected items hidden by the filter', function() {
      ok('editor.update', { filter: '//@today' });
      editor.isDisplayed(item('//bob')).should.equal(false);
      ok<EditorState>('editor.update', { select: ['//bob'] }).selection.items.map((each) => each.text).should.eql(['call bob']);
      editor.isDisplayed(item('//bob')).should.equal(true);
    });

    it('reports missing items', () => fails('editor.update', { focus: 'nope' }, ErrorCode.ItemNotFound));
  });

  describe('Symbols', function() {
    it('resolves @selection', function() {
      editor.moveSelectionToItems(item('//bob'), -1, item('//milk'), 0);
      ok('items.update', { items: ['@selection'], done: true });
      ok<{ items: ItemSnapshot[] }>('items.find', { query: '/Inbox/@done' }).items.length.should.equal(2);
    });

    it('resolves @focused and @hoisted', function() {
      ok<{ items: ItemSnapshot[] }>('items.get', { items: ['@focused', '@hoisted'] }).items.should.eql([]);
      fails('items.create', { text: 'x', parent: '@focused' }, ErrorCode.InvalidParams).should.contain('names 0');
      editor.hoistedItem = item('/Work');
      editor.focusedItem = item('//Meetings');
      texts(ok<{ items: ItemSnapshot[] }>('items.get', { items: ['@focused', '@hoisted'] }).items).should.eql(['Meetings', 'Work']);
    });

    it('uses selection in destinations', function() {
      editor.moveSelectionToItems(item('//Meetings'));
      ok('items.create', { text: '- review', parent: '@selection' });
      texts(ok<{ items: ItemSnapshot[] }>('items.get', { query: '//Meetings', relation: 'children' }).items).should.eql(['standup', 'review']);
    });
  });

  describe('Preferences', function() {
    it('reads preferences from Birch.preferences', function() {
      Birch.preferences.set('BIncludeDateWhenTaggingDone', true);
      const ctx = editorContext(editor, { now: new Date(2026, 9, 12) });
      ok<{ items: ItemSnapshot[] }>('items.update', { items: ['//milk'], done: true }, ctx).items[0].tags.done.should.equal('2026-10-12');
    });
  });

  describe('Commands', function() {
    let disposable: Disposable | null = null;

    afterEach(function() {
      disposable?.dispose();
      disposable = null;
    });

    it('lists commands', function() {
      const { commands } = ok<{ commands: { name: string; title: string }[] }>('command.list');
      commands.map((each) => each.name).should.include('outline-editor:hoist');
      commands.find((each) => each.name === 'outline-editor:hoist')!.title.length.should.be.above(0);
    });

    it('performs commands on the selection', function() {
      editor.moveSelectionToItems(item('/Work'));
      ok('command.perform', { name: 'outline-editor:hoist' }).should.eql({ completed: true, handled: true });
      editor.hoistedItem.should.equal(item('/Work'));
    });

    it('reports commands still waiting for input', function() {
      disposable = Birch.commands.add('outline-editor', 'test:wait', (_detail, _completed) => undefined);
      ok('command.perform', { name: 'test:wait' }).should.eql({ completed: false, handled: null });
    });

    it('passes details to commands', function() {
      let received: unknown;
      disposable = Birch.commands.add('outline-editor', 'test:details', (detail) => {
        received = detail;
      });
      ok('command.perform', { name: 'test:details', details: { level: 2 } }).should.eql({ completed: true, handled: true });
      received!.should.eql({ level: 2 });
    });

    it('rejects unknown commands', () => fails('command.perform', { name: 'outline-editor:frob' }, ErrorCode.InvalidParams));
  });

  describe('editor.evaluateScript', function() {
    it('passes the editor and input', function() {
      ok<{ result: unknown }>('editor.evaluateScript', { script: '(editor, input) => editor.outline.root.children.length * input', input: 2 }).result!.should.equal(4);
    });

    it('has Birch and OutlineEditor in scope', function() {
      ok<{ result: unknown }>('editor.evaluateScript', { script: '() => [typeof Birch.commands, typeof OutlineEditor]' }).result!.should.eql(['object', 'function']);
    });

    it('returns the selection as snapshots', function() {
      editor.moveSelectionToItems(item('//milk'));
      const result = ok<{ result: ItemSnapshot[] }>('editor.evaluateScript', { script: '(editor) => editor.selection.displayedSelectedItems' }).result;
      texts(result).should.eql(['buy milk']);
    });

    it('makes changes one undo step', function() {
      ok('editor.evaluateScript', { script: '(editor) => { editor.outline.root.firstChild.bodyString = "x"; editor.outline.root.lastChild.removeFromParent(); }' });
      outline.undo();
      outline.serialize().should.equal(content);
    });
  });

  describe('OutlineEditor.evaluateScript', function() {
    const evaluate = (script: string, options?: unknown) =>
      JSON.parse(editor.evaluateScript(script, options === undefined ? null : JSON.stringify({ _wrappedValue: options })))._wrappedValue;

    it('returns JSON values', () => evaluate('(editor, options) => options + 1', 1).should.equal(2));

    it('returns items as snapshots', function() {
      evaluate('(editor) => editor.outline.root.firstChild').text.should.equal('Inbox');
    });

    it('reports unconvertible results instead of throwing', function() {
      evaluate('() => { const a = {}; a.a = a; return a; }').should.contain('JSON');
    });

    it('reports script errors as text', () => evaluate('() => { throw new Error("nope") }').should.contain('nope'));
  });
});
