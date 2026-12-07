import * as chai from 'chai';
import type { Disposable } from 'event-kit';
import { Outline } from 'birch-outline/outline';
import { OutlineEditor } from '../src/outline-editor';
import { StyleSheet } from '../src/style-sheet';
import Birch from '../src/birch';
import taskPaperPluginInitFunction from '../src/plugins/taskpaper';
chai.should();

describe('TaskPaper plugin', function() {
  let savedCommands: typeof Birch.commands.commands;
  let pluginDisposable: Disposable;
  let outline: Outline;
  let editor: OutlineEditor;

  before(function() {
    // The plugin's overrides can't be disposed, so restore the command map.
    savedCommands = new Map(Birch.commands.commands);
    pluginDisposable = taskPaperPluginInitFunction();
  });

  after(function() {
    pluginDisposable.dispose();
    Birch.commands.commands = savedCommands;
  });

  beforeEach(function() {
    outline = Outline.createTaskPaperOutline('Inbox:\n\t- one\n\t- two @done\n\t- three\nArchive:\n\t- old @done');
    editor = new OutlineEditor(outline, new StyleSheet(''));
    OutlineEditor.addOutlineEditor(editor);
  });

  afterEach(function() {
    Birch.preferences.set('BRemoveExtraTagsWhenArchivingDone', undefined);
    Birch.preferences.set('BIncludeProjectWhenArchivingDone', undefined);
    editor.destroy();
    outline.destroy();
  });

  describe('archive-done', function() {
    it('archives done items and moves the selection off them', function() {
      const two = outline.evaluateItemPath('//two')[0];
      editor.moveSelectionToItems(two, 1);
      editor.performCommand('outline-editor:archive-done');
      outline.serialize().should.equal('Inbox:\n\t- one\n\t- three\nArchive:\n\t- two @done\n\t- old @done');
      editor.selection.startItem!.bodyString.should.equal('- one');
    });

    it('follows the archive preferences', function() {
      Birch.preferences.set('BIncludeProjectWhenArchivingDone', true);
      editor.performCommand('outline-editor:archive-done');
      outline.serialize().should.contain('\t- two @done @project(Inbox)');
    });
  });
});
