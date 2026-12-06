import * as chai from 'chai';
import { Outline } from '../src/outline';
import { Item } from '../src/item';
import { ItemPath } from '../src/item-path';
import { Automation } from '../src/automation';
import type { AutomationContext, ItemSnapshot } from '../src/automation';
import { stablePath } from '../src/automation/items';
import { itemPathExamples } from '../src/automation/cookbook';
const should = chai.should();

const { ErrorCode } = Automation;

interface Response {
  result?: Record<string, unknown> & { items?: ItemSnapshot[] };
  error?: { code: number; message: string; data?: unknown };
}

const content = [
  'Inbox:',
  '\t- buy milk @today',
  '\t- call bob @due(2026-10-01)',
  '\tNote about inbox',
  'Work:',
  '\t- write report @done(2026-10-10)',
  '\tMeetings:',
  '\t\t- standup @today',
  '- loose task',
].join('\n');

describe('Automation', function() {
  let outline: Outline;
  let context: AutomationContext;

  const send = (method: string, params?: unknown, ctx: AutomationContext = context): Response =>
    JSON.parse(Automation.dispatch(method, params === undefined ? '{}' : JSON.stringify(params), ctx));

  const ok = (method: string, params?: unknown, ctx?: AutomationContext): NonNullable<Response['result']> => {
    const response = send(method, params, ctx);
    should.not.exist(response.error, JSON.stringify(response.error));
    return response.result!;
  };

  const fails = (method: string, params: unknown, code: number, ctx?: AutomationContext): string => {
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

  const lines = () => outline.serialize().split('\n');

  beforeEach(function() {
    outline = Outline.createTaskPaperOutline(content);
    context = { outline, now: new Date(2026, 9, 12) };
  });

  afterEach(function() {
    outline.destroy();
    Outline.outlines.length.should.equal(0);
  });

  describe('Registry', function() {
    it('describes every method with params schemas', function() {
      const descriptions = Automation.describe().filter((each) => !each.name.startsWith('test.'));
      descriptions.map((each) => each.name).sort().should.eql([
        'itemPath.check',
        'items.addToInbox',
        'items.create',
        'items.delete',
        'items.duplicate',
        'items.find',
        'items.get',
        'items.move',
        'items.update',
        'outline.archiveDone',
        'outline.getText',
        'outline.setText',
        'script.evaluate',
        'tags.list',
      ]);
      for (const each of descriptions) {
        each.params.type.should.equal('object');
        each.description.length.should.be.above(0);
      }
    });

    it('adds the document param to outline methods only', function() {
      const byName = new Map(Automation.describe().map((each) => [each.name, each]));
      should.exist(byName.get('items.find')!.params.properties.document);
      should.not.exist(byName.get('itemPath.check')!.params.properties.document);
    });

    it('marks mutating methods', function() {
      const mutating = Automation.describe().filter((each) => each.mutates).map((each) => each.name).sort();
      mutating.should.eql([
        'items.addToInbox',
        'items.create',
        'items.delete',
        'items.duplicate',
        'items.move',
        'items.update',
        'outline.archiveDone',
        'outline.setText',
        'script.evaluate',
      ]);
    });

    it('reports unknown methods', () => fails('items.frob', {}, ErrorCode.MethodNotFound));

    it('reports invalid JSON', function() {
      const response = JSON.parse(Automation.dispatch('items.find', '{', context));
      response.error.code.should.equal(ErrorCode.ParseError);
    });

    it('accepts params as an object or empty string', function() {
      JSON.parse(Automation.dispatch('items.find', { type: 'project' }, context)).result.total.should.equal(3);
      JSON.parse(Automation.dispatch('outline.getText', '', context)).result.text.should.equal(content);
    });

    it('rejects unknown params', function() {
      fails('items.find', { qurey: '//*' }, ErrorCode.InvalidParams).should.contain('params.qurey');
    });

    it('rejects params of the wrong type', function() {
      fails('items.find', { limit: 'ten' }, ErrorCode.InvalidParams).should.contain('params.limit must be an integer');
      fails('items.find', { type: 'todo' }, ErrorCode.InvalidParams).should.contain('one of');
      fails('items.update', { query: '//*', done: 'yes' }, ErrorCode.InvalidParams);
    });

    it('strips the document param before validating', function() {
      ok('items.find', { document: '/tmp/x.taskpaper', type: 'task' }).total!.should.equal(5);
    });

    it('requires an outline for outline methods', () => fails('items.find', {}, ErrorCode.InvalidOperation, {}));

    it('reports thrown errors as internal errors', function() {
      Automation.register({
        name: 'test.throw',
        description: 'Throws.',
        scope: 'global',
        params: { type: 'object', properties: {} },
        run() { throw new Error('boom'); },
      });
      fails('test.throw', {}, ErrorCode.InternalError).should.equal('boom');
    });

    it('requires an editor for editor methods', function() {
      Automation.register({
        name: 'test.editor',
        description: 'Needs an editor.',
        scope: 'editor',
        params: { type: 'object', properties: {} },
        run() { return 'ran'; },
      });
      should.exist(Automation.describe().find((each) => each.name === 'test.editor')!.params.properties.document);
      fails('test.editor', { document: 'x' }, ErrorCode.Unsupported).should.contain('only runs in the app');
      ok('test.editor', {}, { ...context, editor: {} }).should.equal('ran');
    });

    it('call throws AutomationError', function() {
      (() => Automation.call('items.frob', {}, context)).should.throw(Automation.AutomationError);
    });
  });

  describe('Snapshots and refs', function() {
    it('snapshots items', function() {
      const [milk] = ok('items.find', { query: '//milk' }).items!;
      milk.should.eql({
        id: item('//milk').id,
        path: '/"Inbox"/"buy milk"',
        type: 'task',
        text: 'buy milk',
        body: '- buy milk @today',
        tags: { today: '' },
        depth: 2,
        parent: item('/Inbox').id,
        childCount: 0,
      });
    });

    it('omits parent for top-level items', function() {
      const [inbox] = ok('items.find', { query: '/Inbox' }).items!;
      should.not.exist(inbox.parent);
      inbox.childCount.should.equal(3);
    });

    it('nests branches on request', function() {
      const [work] = ok('items.find', { query: '/Work', branches: true }).items!;
      work.children!.map((each) => each.text).should.eql(['write report', 'Meetings']);
      work.children![1].children![0].text.should.equal('standup');
    });

    it('builds stable paths that match only their item', function() {
      for (const each of outline.root.descendants) {
        const path = stablePath(each)!;
        outline.evaluateItemPath(path).should.eql([each]);
      }
    });

    it('omits stable paths when siblings share text', function() {
      const items = ok('items.create', { text: 'dup\ndup', parent: '/Inbox' }).items!;
      should.not.exist(items[0].path);
    });

    it('omits stable paths when a sibling contains the text', function() {
      ok('items.create', { text: 'buy milk and eggs', parent: '/Inbox' });
      should.not.exist(stablePath(item('//"- buy milk @today"')));
    });

    it('quotes stable path segments', function() {
      const [quoted] = ok('items.create', { text: 'say "hi" \\ there' }).items!;
      quoted.path!.should.equal('/"say \\"hi\\" \\\\ there"');
      outline.evaluateItemPath(quoted.path!).map((each) => each.id).should.eql([quoted.id]);
    });

    it('resolves refs by id, path and {id, path}', function() {
      const milk = item('//milk');
      ok('items.get', { items: [milk.id] }).items![0].id.should.equal(milk.id);
      ok('items.get', { items: ['/Inbox/milk'] }).items![0].id.should.equal(milk.id);
      ok('items.get', { items: [{ id: 'gone', path: '/Inbox/milk' }] }).items![0].id.should.equal(milk.id);
    });

    it('reports missing and ambiguous refs', function() {
      fails('items.get', { items: ['nope'] }, ErrorCode.ItemNotFound).should.contain('ids change');
      fails('items.get', { items: ['/Nope'] }, ErrorCode.ItemNotFound);
      fails('items.get', { items: [{ id: 'gone' }] }, ErrorCode.ItemNotFound);
      fails('items.get', { items: ['//@today'] }, ErrorCode.AmbiguousItem).should.contain('2 items');
    });

    it('treats removed items as missing', function() {
      const milk = item('//milk');
      milk.removeFromParent();
      fails('items.get', { items: [milk.id] }, ErrorCode.ItemNotFound);
    });

    it('resolves symbols through the host', function() {
      fails('items.get', { items: ['@selection'] }, ErrorCode.Unsupported);
      const milk = item('//milk');
      const bob = item('//bob');
      const resolveSymbol = (name: string) => (name === '@selection' ? [milk, bob] : undefined);
      ok('items.get', { items: ['@selection'] }, { ...context, resolveSymbol }).items!.map((each) => each.text).should.eql(['buy milk', 'call bob']);
      fails('items.get', { items: ['@other'] }, ErrorCode.Unsupported, { ...context, resolveSymbol });
    });

    it('requires items or query, not both', function() {
      fails('items.get', {}, ErrorCode.InvalidParams);
      fails('items.get', { items: [], query: '//*' }, ErrorCode.InvalidParams);
    });

    it('removes duplicate items', function() {
      const milk = item('//milk');
      ok('items.get', { items: [milk.id, milk.id, '/Inbox/milk'] }).items!.length.should.equal(1);
    });
  });

  describe('outline.getText and outline.setText', function() {
    it('gets the document text', () => ok('outline.getText').text!.should.equal(content));

    it('replaces the document text undoably', function() {
      ok('outline.setText', { text: 'One:\n\t- two' });
      outline.serialize().should.equal('One:\n\t- two');
      outline.undo();
      outline.serialize().should.equal(content);
    });
  });

  describe('items.find', function() {
    it('finds all items by default', () => ok('items.find').total!.should.equal(9));

    it('evaluates item paths', function() {
      ok('items.find', { query: '//@today' }).items!.map((each) => each.text).should.eql(['buy milk', 'standup']);
    });

    it('filters by type, tag, text and done', function() {
      const texts = (params: object) => ok('items.find', params).items!.map((each) => each.text);
      texts({ type: 'project' }).should.eql(['Inbox', 'Work', 'Meetings']);
      texts({ tag: '@due' }).should.eql(['call bob']);
      texts({ tag: 'today', query: '/Work//*' }).should.eql(['standup']);
      texts({ text: 'BOB' }).should.eql(['call bob']);
      texts({ type: 'task', done: false }).should.eql(['buy milk', 'call bob', 'standup', 'loose task']);
      texts({ done: true }).should.eql(['write report']);
    });

    it('limits results and reports the total', function() {
      const result = ok('items.find', { type: 'task', limit: 2 });
      result.items!.length.should.equal(2);
      result.total!.should.equal(5);
    });

    it('defaults to 200 results', function() {
      ok('items.create', { text: Array.from({ length: 250 }, (_, i) => `- task ${i}`).join('\n') });
      ok('items.find', { type: 'task' }).items!.length.should.equal(200);
    });

    it('reports invalid item paths with their location', function() {
      const response = send('items.find', { query: '//(' });
      response.error!.code.should.equal(ErrorCode.InvalidQuery);
      (response.error!.data as { offset: number }).offset.should.equal(3);
    });

    it('rejects invalid tag names', () => fails('items.find', { tag: 'two words' }, ErrorCode.InvalidParams));
  });

  describe('items.get', function() {
    const related = (relation: string, query: string) =>
      ok('items.get', { query, relation }).items!.map((each) => each.text);

    it('gets related items', function() {
      related('children', '/Work').should.eql(['write report', 'Meetings']);
      related('descendants', '/Work').should.eql(['write report', 'Meetings', 'standup']);
      related('ancestors', '//standup').should.eql(['Work', 'Meetings']);
      related('parent', '//standup').should.eql(['Meetings']);
      related('project', '//standup').should.eql(['Meetings']);
      related('project', '//loose').should.eql([]);
      related('parent', '//@today').should.eql(['Inbox', 'Meetings']);
    });

    it('limits results', () => ok('items.get', { query: '//*', limit: 3 }).items!.length.should.equal(3));
  });

  describe('items.create', function() {
    it('appends top-level items by default', function() {
      ok('items.create', { text: '- new task @today' }).items![0].should.include({ type: 'task', text: 'new task', depth: 1 });
      lines()[lines().length - 1].should.equal('- new task @today');
    });

    it('creates nested items from indented text', function() {
      const [project] = ok('items.create', { text: 'Home:\n\t- sweep\n\t- mop\n' }).items!;
      project.childCount.should.equal(2);
      lines().slice(-3).should.eql(['Home:', '\t- sweep', '\t- mop']);
    });

    it('inserts first or last under a parent', function() {
      ok('items.create', { text: '- first', parent: '/Inbox', position: 'first' });
      ok('items.create', { text: '- last', parent: '/Inbox' });
      ok('items.get', { query: '/Inbox', relation: 'children' }).items!.map((each) => each.text)
        .should.eql(['first', 'buy milk', 'call bob', 'Note about inbox', 'last']);
    });

    it('inserts before or after an item', function() {
      ok('items.create', { text: '- before', before: '//bob' });
      ok('items.create', { text: '- after', after: '//bob' });
      ok('items.get', { query: '/Inbox', relation: 'children' }).items!.map((each) => each.text)
        .should.eql(['buy milk', 'before', 'call bob', 'after', 'Note about inbox']);
    });

    it('inserts last before trailing blank lines', function() {
      ok('outline.setText', { text: '- x\n' });
      ok('items.create', { text: '- y' });
      outline.serialize().should.equal('- x\n- y\n');
    });

    it('rejects conflicting destinations', function() {
      fails('items.create', { text: 'x', before: '//bob', parent: '/Inbox' }, ErrorCode.InvalidParams);
      fails('items.create', { text: 'x', before: '//bob', after: '//bob' }, ErrorCode.InvalidParams);
    });

    it('rejects empty text', () => fails('items.create', { text: '\n' }, ErrorCode.InvalidParams));

    it('is one undo step', function() {
      ok('items.create', { text: 'a\nb\nc', parent: '/Work' });
      outline.undo();
      outline.serialize().should.equal(content);
    });
  });

  describe('items.addToInbox', function() {
    it('appends to the Inbox project', function() {
      ok('items.addToInbox', { text: '- new\n- newer' }).items!.map((each) => each.text).should.eql(['new', 'newer']);
      ok('items.get', { query: '/Inbox', relation: 'children' }).items!.map((each) => each.text)
        .should.eql(['buy milk', 'call bob', 'Note about inbox', 'new', 'newer']);
    });

    it('finds an Inbox project that has tags', function() {
      ok('outline.setText', { text: 'Work:\nInbox: @focus\n\t- old' });
      ok('items.addToInbox', { text: '- new' });
      outline.serialize().should.equal('Work:\nInbox: @focus\n\t- old\n\t- new');
    });

    it('creates the Inbox project at the top', function() {
      ok('outline.setText', { text: 'Work:\n\t- x\n' });
      ok('items.addToInbox', { text: '- new\n\tnote' });
      outline.serialize().should.equal('Inbox:\n\t- new\n\t\tnote\nWork:\n\t- x\n');
    });

    it('is one undo step', function() {
      ok('outline.setText', { text: 'Work:' });
      ok('items.addToInbox', { text: '- new' });
      outline.undo();
      outline.serialize().should.equal('Work:');
    });

    it('rejects empty text', () => fails('items.addToInbox', { text: ' \n' }, ErrorCode.InvalidParams));
  });

  describe('items.update', function() {
    const milk = () => ok('items.get', { items: ['/Inbox/milk'] }).items![0];

    it('sets text and keeps type syntax and tags', function() {
      ok('items.update', { items: ['/Inbox/milk'], text: 'buy oat milk' });
      milk().body.should.equal('- buy oat milk @today');
    });

    it('prepends and appends text', function() {
      ok('items.update', { items: ['/Inbox/milk'], prependText: 'please ', appendText: ' now' });
      milk().body.should.equal('- please buy milk now @today');
    });

    it('sets the body', function() {
      ok('items.update', { items: ['/Inbox/milk'], body: 'Groceries:' });
      ok('items.get', { items: ['/Inbox/Groceries'] }).items![0].should.include({ type: 'project', text: 'Groceries' });
    });

    it('rejects body with text and multi-line text', function() {
      fails('items.update', { items: ['/Inbox/milk'], body: 'a', text: 'b' }, ErrorCode.InvalidParams);
      fails('items.update', { items: ['/Inbox/milk'], text: 'a\nb' }, ErrorCode.InvalidParams);
    });

    it('changes the type', function() {
      ok('items.update', { items: ['/Inbox/milk'], type: 'note' });
      milk().body.should.equal('buy milk @today');
      ok('items.update', { items: ['/Inbox/milk'], type: 'project' });
      milk().body.should.equal('buy milk: @today');
    });

    it('sets, removes and clears tags', function() {
      ok('items.update', { items: ['/Inbox/milk'], setTags: { '@due': '2026-10-20', flag: '' }, removeTags: ['today'] });
      milk().tags.should.eql({ due: '2026-10-20', flag: '' });
      ok('items.update', { items: ['/Inbox/milk'], clearTags: true });
      milk().body.should.equal('- buy milk');
    });

    it('escapes tag values', function() {
      ok('items.update', { items: ['/Inbox/milk'], setTags: { note: 'a (b)' } });
      milk().body.should.equal('- buy milk @today @note(a \\(b\\))');
      milk().tags.note.should.equal('a (b)');
    });

    it('toggles tags across items', function() {
      ok('items.update', { query: '/Inbox/task', toggleTags: ['today'] });
      ok('items.find', { tag: 'today', query: '/Inbox//*' }).total!.should.equal(2);
      ok('items.update', { query: '/Inbox/task', toggleTags: ['today'] });
      ok('items.find', { tag: 'today', query: '/Inbox//*' }).total!.should.equal(0);
    });

    it('marks done without a date by default', function() {
      ok('items.update', { items: ['/Inbox/milk'], done: true });
      milk().tags.done.should.equal('');
    });

    it('marks done with a date when the preference is on', function() {
      ok('items.update', { items: ['/Inbox/milk'], done: true }, { ...context, preferences: { includeDateWhenTaggingDone: true } });
      milk().tags.done.should.equal('2026-10-12');
    });

    it('keeps existing done dates', function() {
      ok('items.update', { query: '//task', done: true });
      ok('items.get', { items: ['//report'] }).items![0].tags.done.should.equal('2026-10-10');
    });

    it('toggles done like the editor', function() {
      ok('items.update', { query: '/Work//task', done: 'toggle' });
      ok('items.find', { query: '/Work//task', done: true }).total!.should.equal(2);
      ok('items.update', { query: '/Work//task', done: 'toggle' });
      ok('items.find', { query: '/Work//task', done: true }).total!.should.equal(0);
    });

    it('marks not done', function() {
      ok('items.update', { query: '//@done', done: false });
      ok('items.find', { done: true }).total!.should.equal(0);
    });

    it('rejects reserved tags before changing anything', function() {
      fails('items.update', { query: '//task', text: 'x', setTags: { type: 'task' } }, ErrorCode.InvalidParams).should.contain('type param');
      fails('items.update', { query: '//task', text: 'x', removeTags: ['id'] }, ErrorCode.InvalidParams);
      outline.serialize().should.equal(content);
    });

    it('is one undo step', function() {
      ok('items.update', { query: '//task', appendText: '!', setTags: { x: '1' }, done: true });
      outline.undo();
      outline.serialize().should.equal(content);
    });

    it('returns the updated items', function() {
      ok('items.update', { query: '//@today', setTags: { flag: '' } }).items!.map((each) => each.tags)
        .should.eql([{ today: '', flag: '' }, { today: '', flag: '' }]);
    });
  });

  describe('items.move', function() {
    const children = (query: string) => ok('items.get', { query, relation: 'children' }).items!.map((each) => each.text);

    it('moves items with their children', function() {
      ok('items.move', { items: ['/Work/Meetings'], parent: '/Inbox', position: 'first' });
      children('/Inbox').should.eql(['Meetings', 'buy milk', 'call bob', 'Note about inbox']);
      children('/Inbox/Meetings').should.eql(['standup']);
    });

    it('moves items to the top level by default', function() {
      ok('items.move', { query: '/Inbox/task' });
      lines().slice(-2).should.eql(['- buy milk @today', '- call bob @due(2026-10-01)']);
    });

    it('moves only branch roots, in outline order', function() {
      ok('items.move', { items: ['//standup', '/Work/Meetings', '//report'], before: '/Inbox' });
      lines().slice(0, 4).should.eql(['- write report @done(2026-10-10)', 'Meetings:', '\t- standup @today', 'Inbox:']);
    });

    it('moves before a moved item', function() {
      ok('items.move', { query: '/Inbox/task', before: '//milk' });
      children('/Inbox').should.eql(['buy milk', 'call bob', 'Note about inbox']);
    });

    it('refuses to move items into themselves', function() {
      fails('items.move', { items: ['/Work'], parent: '//Meetings' }, ErrorCode.InvalidOperation);
      fails('items.move', { items: ['/Work'], parent: '/Work' }, ErrorCode.InvalidOperation);
    });

    it('is one undo step', function() {
      ok('items.move', { query: '//task', parent: '/Work' });
      outline.undo();
      outline.serialize().should.equal(content);
    });
  });

  describe('items.duplicate', function() {
    it('copies items after the last one by default', function() {
      const copies = ok('items.duplicate', { items: ['/Work/Meetings'] }).items!;
      copies[0].id.should.not.equal(item('/Work/Meetings[0]').id);
      ok('items.get', { query: '/Work', relation: 'children' }).items!.map((each) => each.text)
        .should.eql(['write report', 'Meetings', 'Meetings']);
      copies[0].childCount.should.equal(1);
    });

    it('copies items to a destination', function() {
      ok('items.duplicate', { items: ['//milk'], parent: '/Work', position: 'first' });
      ok('items.find', { text: 'milk' }).total!.should.equal(2);
      lines()[5].should.equal('\t- buy milk @today');
    });

    it('copies items before or after an item', function() {
      ok('items.duplicate', { items: ['//report'], before: '//Meetings' });
      ok('items.duplicate', { items: ['//milk'], after: '//bob' });
      ok('items.get', { query: '/Work', relation: 'children' }).items!.map((each) => each.text)
        .should.eql(['write report', 'write report', 'Meetings']);
      ok('items.get', { query: '/Inbox', relation: 'children' }).items!.map((each) => each.text)
        .should.eql(['buy milk', 'call bob', 'buy milk', 'Note about inbox']);
    });

    it('copies branches once when items are nested', function() {
      const copies = ok('items.duplicate', { items: ['/Work', '//standup'] }).items!;
      copies.map((each) => each.text).should.eql(['Work']);
      ok('items.find', { text: 'standup' }).total!.should.equal(2);
    });

    it('is one undo step', function() {
      ok('items.duplicate', { query: '//task' });
      outline.undo();
      outline.serialize().should.equal(content);
    });
  });

  describe('items.delete', function() {
    it('deletes items with their children', function() {
      ok('items.delete', { items: ['/Work', '//standup'] }).count!.should.equal(4);
      lines().should.not.include('Work:');
      ok('items.find', { text: 'standup' }).total!.should.equal(0);
    });

    it('keeps children on request', function() {
      ok('items.delete', { items: ['/Work/Meetings'], keepChildren: true }).count!.should.equal(1);
      ok('items.get', { items: ['//standup'], relation: 'parent' }).items![0].text.should.equal('Work');
      lines().slice(4, 7).should.eql(['Work:', '\t- write report @done(2026-10-10)', '\t- standup @today']);
    });

    it('keeps children of nested deleted items', function() {
      ok('items.delete', { items: ['/Work', '//Meetings'], keepChildren: true }).count!.should.equal(2);
      lines().slice(4, 6).should.eql(['- write report @done(2026-10-10)', '- standup @today']);
    });

    it('is one undo step', function() {
      ok('items.delete', { query: '//task' });
      outline.undo();
      outline.serialize().should.equal(content);
    });
  });

  describe('outline.archiveDone', function() {
    it('archives done items', function() {
      ok('outline.archiveDone').count!.should.equal(1);
      lines().slice(-2).should.eql(['Archive:', '\t- write report @done(2026-10-10)']);
    });

    it('follows the archive preferences', function() {
      ok('items.update', { items: ['//report'], setTags: { flag: '' } });
      ok('outline.archiveDone', {}, { ...context, preferences: { removeExtraTagsWhenArchivingDone: true, includeProjectWhenArchivingDone: true } });
      lines()[lines().length - 1].should.equal('\t- write report @done(2026-10-10) @project(Work)');
    });

    it('ignores items already in the archive', function() {
      ok('outline.archiveDone');
      ok('outline.archiveDone').count!.should.equal(0);
    });
  });

  describe('tags.list', function() {
    it('lists tags and their values', function() {
      ok('tags.list').tags!.should.eql([
        { name: 'done', values: ['2026-10-10'] },
        { name: 'due', values: ['2026-10-01'] },
        { name: 'today', values: [] },
      ]);
    });
  });

  describe('itemPath.check', function() {
    it('returns the syntax guide without a query', function() {
      const result = ok('itemPath.check', {}, {});
      (result.guide as string).should.contain('Examples:');
    });

    it('parses every guide example', function() {
      for (const each of itemPathExamples) {
        should.not.exist(ItemPath.parse(each.query, undefined, { project: true, task: true, note: true }).error, each.query);
      }
    });

    it('checks a query without a document', () => ok('itemPath.check', { query: '//@today' }, {}).should.eql({ valid: true }));

    it('counts matches with a document', () => ok('itemPath.check', { query: '//@today' }).should.eql({ valid: true, count: 2 }));

    it('reports syntax errors with their location', function() {
      const result = ok('itemPath.check', { query: '@done and' });
      result.valid!.should.equal(false);
      (result.error as { column: number }).column.should.equal(7);
    });
  });

  describe('script.evaluate', function() {
    it('passes the outline and input', function() {
      ok('script.evaluate', { script: '(outline, input) => outline.root.children.length + input', input: 10 }).result!.should.equal(13);
    });

    it('returns items as snapshots', function() {
      const result = ok('script.evaluate', { script: '(outline) => ({ projects: outline.evaluateItemPath("//project *") })' }).result as { projects: ItemSnapshot[] };
      result.projects.map((each) => each.text).should.eql(['Inbox', 'Work', 'Meetings']);
    });

    it('provides model classes', function() {
      ok('script.evaluate', { script: '() => [Item, ItemPath, DateTime, Outline].map((each) => typeof each)' }).result!
        .should.eql(['function', 'function', 'function', 'function']);
    });

    it('returns null for undefined', () => should.equal(ok('script.evaluate', { script: '() => undefined' }).result, null));

    it('reports script errors', function() {
      fails('script.evaluate', { script: '() => { throw new Error("nope") }' }, ErrorCode.ScriptError).should.equal('nope');
      fails('script.evaluate', { script: '(' }, ErrorCode.ScriptError);
      fails('script.evaluate', { script: '42' }, ErrorCode.ScriptError).should.contain('must be a function');
      fails('script.evaluate', { script: 'async () => 1' }, ErrorCode.ScriptError).should.contain('promise');
    });

    it('reports results that are not JSON', function() {
      fails('script.evaluate', { script: '() => { const a = {}; a.a = a; return a; }' }, ErrorCode.ScriptError).should.contain('JSON');
    });

    it('makes changes one undo step', function() {
      ok('script.evaluate', { script: '(outline) => { outline.root.firstChild.bodyString = "x"; outline.root.lastChild.removeFromParent(); }' });
      outline.undo();
      outline.serialize().should.equal(content);
    });
  });
});
