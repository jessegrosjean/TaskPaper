import { Item } from 'birch-outline/src/item';
import type { Disposable } from 'event-kit';
import moment from 'moment';
import Birch from '../birch';

import type { OutlineEditor, SelectionLike } from '../outline-editor';
import type { Selection } from '../selection';
type OutlineEditorLike = OutlineEditor;

const archiveDone = function(editor: OutlineEditorLike): void {
  const {
    outline
  } = editor;
  // Widened: reassigned below to plain {startItem}/{start} literals, which
  // moveSelectionToItems resolves by duck-typing.
  let selection: Selection | SelectionLike = editor.selection;
  // Destructured before any reassignment, so these come off the real
  // editor.selection.
  const { startItem, endItem } = editor.selection;
  let archive = outline.evaluateItemPath("//@text = Archive:")[0];
  const doneItems = Item.getCommonAncestors(outline.evaluateItemPath("//@done except //@text = Archive://@done"));
  const removeExtraTags = Birch.preferences.get('BRemoveExtraTagsWhenArchivingDone');
  const addProjectTag = Birch.preferences.get('BIncludeProjectWhenArchivingDone');

  outline.groupUndoAndChanges(function() {
    if (!archive) {
      outline.root.appendChildren(archive = outline.createItem('Archive:'));
    }
    for (const each of doneItems) {
      if (removeExtraTags) {
        for (const eachName of each.attributeNames) {
          if ((eachName.indexOf('data-') === 0) && (eachName !== 'data-type') && (eachName !== 'data-done')) {
            each.removeAttribute(eachName);
          }
        }
      }
      if (addProjectTag) {
        const projects = outline.evaluateItemPath('ancestor::@type=project', each).map((eachProject: Item) => eachProject.bodyContentString).join(' / ');
        if (projects) {
          each.setAttribute('data-project', projects);
        }
      }
      if (((each === startItem) || each.contains(startItem)) || ((each === endItem) || each.contains(endItem))) {
        const previousItem = editor.getPreviousDisplayedItem(startItem);
        if (previousItem) {
          selection = {startItem: previousItem, startOffset: -1};
        } else {
          selection = {start: 0};
        }
      }
    }
    archive.insertChildrenBefore(doneItems, archive.firstChild);
  });
  editor.moveSelectionToItems(selection);
};

const toggleDateAttribute = function(editor: OutlineEditorLike, placeholder: string, tag: string, completedCallback?: (handled: boolean) => void): unknown {
  const attributeName = `data-${tag}`;
  const items = editor.selection.displayedSelectedItems;
  if (editor.hasAttribute(attributeName, items)) {
    editor.setAttribute(items, attributeName, null);
    return (typeof completedCallback === 'function' ? completedCallback(true) : undefined);
  } else {
    return editor.getDateFromUser(placeholder, `@${tag}(%@)`, function(date: Date | null | undefined) {
      if (date) {
        editor.toggleAttribute(attributeName, Birch.DateTime.format(date, false, false), items);
        return (typeof completedCallback === 'function' ? completedCallback(true) : undefined);
      } else {
        return (typeof completedCallback === 'function' ? completedCallback(false) : undefined);
      }
    });
  }
};

const clearTags = function(editor: OutlineEditorLike): void {
  const {
    selection
  } = editor;
  editor.outline.groupUndoAndChanges(() => {
    for (const each of selection.displayedSelectedItems) {
      for (const eachName of each.attributeNames) {
        if ((eachName.indexOf('data-') === 0) && (eachName !== 'data-type')) {
          each.removeAttribute(eachName);
        }
      }
    }
  });
  editor.moveSelectionToItems(selection);
};

const importReminders = (editor: OutlineEditorLike, completedCallback?: (handled: boolean) => void): unknown => editor.nativeEditor.importRemindersWithCallback(completedCallback);

// NOTE: importReminderCopiesWithCallback has never existed on the native
// editor stub (importRemindersWithCallback is the real member) — the Swift
// host provides it at runtime; typed as a documented indexed call.
const importReminderCopies = (editor: OutlineEditorLike, completedCallback?: (handled: boolean) => void): unknown => (editor.nativeEditor as unknown as Record<string, (cb?: (handled: boolean) => void) => unknown>)['importReminderCopiesWithCallback'](completedCallback);

const exportToReminders = (editor: OutlineEditorLike, completedCallback?: (handled: boolean) => void): unknown => editor.nativeEditor.exportToRemindersWithCallback(completedCallback);

const exportCopyToReminders = (editor: OutlineEditorLike, completedCallback?: (handled: boolean) => void): unknown => editor.nativeEditor.exportCopyToRemindersWithCallback(completedCallback);

const taskPaperPluginInitFunction = function(): Disposable {

  Birch.commands.override('outline-editor', {
    // This doesn't seem right ... insert-Tab command should "insert tab"?
    'outline-editor:insert-tab'(_e) { return this.moveLinesRight(); },
    'outline-editor:insert-backtab'(_e) { return this.moveLinesLeft(); },
    'outline-editor:backspace'(e) {
      const {
        selection
      } = this;
      if ((selection.length === 0) && (selection.startOffset === 0) && (selection.startItem.depth > (this.hoistedItem.depth + 1))) {
        return this.moveLinesLeft();
      } else {
        return this.backspace(e);
      }
    }
  }
  );

  return Birch.commands.add('outline-editor', {
    'outline-editor:format-project'(_e) { return this.setAttribute(null, 'data-type', 'project'); },
    'outline-editor:format-task'(_e) { return this.setAttribute(null, 'data-type', 'task'); },
    'outline-editor:format-note'(_e) { return this.setAttribute(null, 'data-type', 'note'); },
    'outline-editor:toggle-done'(_e) {
      let value;
      if (Birch.preferences.get('BIncludeDateWhenTaggingDone')) {
        value = moment().format('YYYY-MM-DD');
      }
      return this.toggleAttribute('data-done', value);
    },
    'outline-editor:toggle-today'(_e) { return this.toggleAttribute('data-today'); },
    'outline-editor:toggle-start'(_e, completedCallback) {
      return toggleDateAttribute(this, 'Start Date', 'start', completedCallback);
    },
    'outline-editor:toggle-due'(_e, completedCallback) {
      return toggleDateAttribute(this, 'Due Date', 'due', completedCallback);
    },
    'outline-editor:remove-tags'(_e) { return clearTags(this); },
    'outline-editor:archive-done'(_e) { return archiveDone(this); },
    'outline-editor:new-task'(_e) {
      this.focus();
      const task = this.insertItem('- New Task');
      return this.moveSelectionToItems(task, 2, task, task.bodyString.length);
    },
    'outline-editor:new-note'(_e) {
      this.focus();
      const note = this.insertItem('New Note');
      return this.moveSelectionToItems(note, 0, note, note.bodyString.length);
    },
    'outline-editor:new-project'(_e) {
      this.focus();
      const project = this.insertItem('New Project:');
      return this.moveSelectionToItems(project, 0, project, project.bodyString.length - 1);
    },
    'outline-editor:import-reminders'(_e, completedCallback) {
      return importReminders(this, completedCallback);
    },
    'outline-editor:import-reminder-copies'(_e, completedCallback) {
      return importReminderCopies(this, completedCallback);
    },
    'outline-editor:export-to-reminders'(_e, completedCallback) {
      return exportToReminders(this, completedCallback);
    },
    'outline-editor:export-copy-to-reminders'(_e, completedCallback) {
      return exportCopyToReminders(this, completedCallback);
    }
  }
  );
};

export = taskPaperPluginInitFunction;
