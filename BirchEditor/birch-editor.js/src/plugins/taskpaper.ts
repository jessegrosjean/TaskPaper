// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS205: Consider reworking code to avoid use of IIFEs
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
import { Item } from 'birch-outline/src/item';
import moment from 'moment';
import Birch from '../birch';

const archiveDone = function(editor) {
  const {
    outline
  } = editor;
  let {
    selection
  } = editor;
  const {
    startItem
  } = selection;
  const {
    endItem
  } = selection;
  let archive = outline.evaluateItemPath("//@text = Archive:")[0];
  const doneItems = Item.getCommonAncestors(outline.evaluateItemPath("//@done except //@text = Archive://@done"));
  const removeExtraTags = Birch.preferences.get('BRemoveExtraTagsWhenArchivingDone');
  const addProjectTag = Birch.preferences.get('BIncludeProjectWhenArchivingDone');

  outline.groupUndoAndChanges(function() {
    if (!archive) {
      outline.root.appendChildren(archive = outline.createItem('Archive:'));
    }
    for (var each of Array.from(doneItems)) {
      if (removeExtraTags) {
        for (var eachName of Array.from(each.attributeNames)) {
          if ((eachName.indexOf('data-') === 0) && (eachName !== 'data-type') && (eachName !== 'data-done')) {
            each.removeAttribute(eachName);
          }
        }
      }
      if (addProjectTag) {
        var projects;
        if (projects = (Array.from(outline.evaluateItemPath('ancestor::@type=project', each)).map((eachProject) => eachProject.bodyContentString)).join(' / ')) {
          each.setAttribute('data-project', projects);
        }
      }
      if (((each === startItem) || each.contains(startItem)) || ((each === endItem) || each.contains(endItem))) {
        var previousItem;
        if ((previousItem = editor.getPreviousDisplayedItem(startItem))) {
          selection = {startItem: previousItem, startOffset: -1};
        } else {
          selection = {start: 0};
        }
      }
    }
    return archive.insertChildrenBefore(doneItems, archive.firstChild);
  });
  return editor.moveSelectionToItems(selection);
};

const toggleDateAttribute = function(editor, placeholder, tag, completedCallback) {
  const attributeName = `data-${tag}`;
  const items = editor.selection.displayedSelectedItems;
  if (editor.hasAttribute(attributeName, items)) {
    editor.setAttribute(items, attributeName, null);
    return (typeof completedCallback === 'function' ? completedCallback(true) : undefined);
  } else {
    return editor.getDateFromUser(placeholder, `@${tag}(%@)`, function(date) {
      if (date) {
        editor.toggleAttribute(attributeName, Birch.DateTime.format(date, false, false), items);
        return (typeof completedCallback === 'function' ? completedCallback(true) : undefined);
      } else {
        return (typeof completedCallback === 'function' ? completedCallback(false) : undefined);
      }
    });
  }
};

const clearTags = function(editor) {
  const {
    selection
  } = editor;
  editor.outline.groupUndoAndChanges(() => Array.from(selection.displayedSelectedItems).map((each) =>
    (() => {
      const result = [];
      for (var eachName of Array.from(each.attributeNames)) {
        if ((eachName.indexOf('data-') === 0) && (eachName !== 'data-type')) {
          result.push(each.removeAttribute(eachName));
        } else {
          result.push(undefined);
        }
      }
      return result;
    })()));
  return editor.moveSelectionToItems(selection);
};

const importReminders = (editor, completedCallback) => editor.nativeEditor.importRemindersWithCallback(completedCallback);

const importReminderCopies = (editor, completedCallback) => editor.nativeEditor.importReminderCopiesWithCallback(completedCallback);

const exportToReminders = (editor, completedCallback) => editor.nativeEditor.exportToRemindersWithCallback(completedCallback);

const exportCopyToReminders = (editor, completedCallback) => editor.nativeEditor.exportCopyToRemindersWithCallback(completedCallback);

const taskPaperPluginInitFunction = function() {

  Birch.commands.override('outline-editor', {
    // This doesn't seem right ... insert-Tab command should "insert tab"?
    'outline-editor:insert-tab'(e) { return this.moveLinesRight(); },
    'outline-editor:insert-backtab'(e) { return this.moveLinesLeft(); },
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
    'outline-editor:format-project'(e) { return this.setAttribute(null, 'data-type', 'project'); },
    'outline-editor:format-task'(e) { return this.setAttribute(null, 'data-type', 'task'); },
    'outline-editor:format-note'(e) { return this.setAttribute(null, 'data-type', 'note'); },
    'outline-editor:toggle-done'(e) {
      let value;
      if (Birch.preferences.get('BIncludeDateWhenTaggingDone')) {
        value = moment().format('YYYY-MM-DD');
      }
      return this.toggleAttribute('data-done', value);
    },
    'outline-editor:toggle-today'(e) { return this.toggleAttribute('data-today'); },
    'outline-editor:toggle-start'(e, completedCallback) {
      return toggleDateAttribute(this, 'Start Date', 'start', completedCallback);
    },
    'outline-editor:toggle-due'(e, completedCallback) {
      return toggleDateAttribute(this, 'Due Date', 'due', completedCallback);
    },
    'outline-editor:remove-tags'(e) { return clearTags(this); },
    'outline-editor:archive-done'(e) { return archiveDone(this); },
    'outline-editor:new-task'(e) {
      this.focus();
      const task = this.insertItem('- New Task');
      return this.moveSelectionToItems(task, 2, task, task.bodyString.length);
    },
    'outline-editor:new-note'(e) {
      this.focus();
      const note = this.insertItem('New Note');
      return this.moveSelectionToItems(note, 0, note, note.bodyString.length);
    },
    'outline-editor:new-project'(e) {
      this.focus();
      const project = this.insertItem('New Project:');
      return this.moveSelectionToItems(project, 0, project, project.bodyString.length - 1);
    },
    'outline-editor:import-reminders'(e, completedCallback) {
      return importReminders(this, completedCallback);
    },
    'outline-editor:import-reminder-copies'(e, completedCallback) {
      return importReminderCopies(this, completedCallback);
    },
    'outline-editor:export-to-reminders'(e, completedCallback) {
      return exportToReminders(this, completedCallback);
    },
    'outline-editor:export-copy-to-reminders'(e, completedCallback) {
      return exportCopyToReminders(this, completedCallback);
    }
  }
  );
};

export = taskPaperPluginInitFunction;
