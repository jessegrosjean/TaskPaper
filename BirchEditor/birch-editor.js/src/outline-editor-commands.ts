// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
const Birch = require('./birch');

Birch.commands.add('outline-editor', {

  /*
  'core:cut': (e) -> @cutSelection clipboardAsDatatransfer
  'core:copy': (e) -> @copySelection clipboardAsDatatransfer
  'core:paste': (e) -> @pasteToSelection clipboardAsDatatransfer

  'outline-editor:cut-opml': (e) -> @cutSelection(clipboardAsDatatransfer, ItemSerializer.OPMLMimeType)
  'outline-editor:copy-opml': (e) -> @copySelection(clipboardAsDatatransfer, ItemSerializer.OPMLMimeType)
  'outline-editor:paste-opml': (e) -> @pasteToSelection(clipboardAsDatatransfer, ItemSerializer.OPMLMimeType)

  'outline-editor:cut-text': (e) -> @cutSelection(clipboardAsDatatransfer, ItemSerializer.TEXTMimeType)
  'outline-editor:copy-text': (e) -> @copySelection(clipboardAsDatatransfer, ItemSerializer.TEXTMimeType)
  'outline-editor:paste-text': (e) -> @pasteToSelection(clipboardAsDatatransfer, ItemSerializer.TEXTMimeType)
  */

  // Text Commands
  'outline-editor:undo'(e) { return this.undo(); },
  'outline-editor:redo'(e) { return this.redo(); },
  'outline-editor:backspace'(e) { return this.backspace(); },
  'outline-editor:insert-tab'(e) { return this.insertTab(); },
  'outline-editor:insert-backtab'(e) { return this.insertBacktab(); },
  'outline-editor:newline'(e) { return this.insertNewline(); },
  'outline-editor:newline-above'(e) { return this.insertNewlineAbove(); },
  'outline-editor:newline-below'(e) { return this.insertNewlineBelow(); },
  'outline-editor:newline-without-indent'(e) { return this.insertNewlineWithoutIndent(); },
  'outline-editor:move-lines-right'(e) { return this.moveLinesRight(); },
  'outline-editor:move-lines-left'(e) { return this.moveLinesLeft(); },
  'outline-editor:move-lines-up'(e) { return this.moveLinesUp(); },
  'outline-editor:move-lines-down'(e) { return this.moveLinesDown(); },
  'outline-editor:group-lines'(e) { return this.groupLines(); },
  'outline-editor:duplicate-lines'(e) { return this.duplicateLines(); },
  'outline-editor:delete-lines'(e) { return this.deleteLines(); },

  // Outline Commands

  'outline-editor:move-branches-left'(e) { return this.moveBranchesLeft(); },
  'outline-editor:move-branches-right'(e) { return this.moveBranchesRight(); },
  'outline-editor:move-branches-up'(e) { return this.moveBranchesUp(); },
  'outline-editor:move-branches-down'(e) { return this.moveBranchesDown(); },
  /*
  'outline-editor:delete-branches': (e) -> @deleteBranches(e?.items)
  'outline-editor:promote-child-branches': (e) -> @promoteChildBranches()
  'outline-editor:demote-trailing-sibling-branches': (e) -> @demoteTrailingSiblingBranches()
  'outline-editor:group-branches': (e) -> @groupBranches()
  'outline-editor:duplicate-branches': (e) -> @duplicateBranches()
  */

  // Text Insert Commands

  'outline-editor:insert-date'(e, completedCallback) { return this.insertDate(completedCallback); },
  'outline-editor:tag-with'(e, completedCallback) { return this.toggleUserSelectedAttribute(null, true, completedCallback); },

  // Text Formatting Commands

  /*
  'outline-editor:toggle-abbreviation': (e) -> @toggleTextAttribute 'ABBR'
  'outline-editor:toggle-bold': (e) -> @toggleTextAttribute 'B'
  'outline-editor:toggle-citation': (e) -> @toggleTextAttribute 'CITE'
  'outline-editor:toggle-code': (e) -> @toggleTextAttribute 'CODE'
  'outline-editor:toggle-definition': (e) -> @toggleTextAttribute 'DFN'
  'outline-editor:toggle-emphasis': (e) -> @toggleTextAttribute 'EM'
  'outline-editor:toggle-italic': (e) -> @toggleTextAttribute 'I'
  'outline-editor:toggle-keyboard-input': (e) -> @toggleTextAttribute 'KBD'
  'outline-editor:toggle-inline-quote': (e) -> @toggleTextAttribute 'Q'
  'outline-editor:toggle-strikethrough': (e) -> @toggleTextAttribute 'S'
  'outline-editor:toggle-sample-output': (e) -> @toggleTextAttribute 'SAMP'
  'outline-editor:toggle-small': (e) -> @toggleTextAttribute 'SMALL'
  'outline-editor:toggle-strong': (e) -> @toggleTextAttribute 'STRONG'
  'outline-editor:toggle-subscript': (e) -> @toggleTextAttribute 'SUB'
  'outline-editor:toggle-superscript': (e) -> @toggleTextAttribute 'SUP'
  'outline-editor:toggle-underline': (e) -> @toggleTextAttribute 'U'
  'outline-editor:toggle-variable': (e) -> @toggleTextAttribute 'VAR'
  'outline-editor:clear-formatting': (e) -> @clearFormatting()
  */

  'outline-editor:upper-case'(e) { return this.upperCase(); },
  'outline-editor:lower-case'(e) { return this.lowerCase(); },

  'outline-editor:fold'(e) { return this.fold(e != null ? e.item : undefined, undefined, e != null ? e.allowFoldAncestor : undefined); },
  'outline-editor:fold-completely'(e) { return this.fold(e != null ? e.item : undefined, true); },
  'outline-editor:expand'(e) { return this.expand(); },
  'outline-editor:expand-completely'(e) { return this.expand(null, true); },
  'outline-editor:expand-all'(e) { return this.setExpanded(this.hoistedItem.descendants); },
  'outline-editor:collapse'(e) { return this.collapse(); },
  'outline-editor:collapse-completely'(e) { return this.collapse(null, true); },
  'outline-editor:collapse-all'(e) { return this.setCollapsed(this.hoistedItem.descendants); },
  'outline-editor:increase-expansion-level'(e) { return this.increaseExpansionLevel(); },
  'outline-editor:decrease-expansion-level'(e) { return this.decreaseExpansionLevel(); },
  'outline-editor:home'(e) { return this.hoistedItem = null; },
  'outline-editor:hoist'(e) { return this.hoist(); },
  'outline-editor:unhoist'(e) { return this.unhoist(); },
  'outline-editor:focus-in'(e) { return this.focusIn(e != null ? e.item : undefined); },
  'outline-editor:focus-out'(e) { return this.focusOut(); },
  'outline-editor:refresh-search'(e) { return this.refreshFilter(); },
  /*
  'outline-editor:reveal-item': (e) -> @revealItem()
  'outline-editor:open-link': (e) -> @openLink()
  'outline-editor:copy-link': (e) -> @copyLink()
  'outline-editor:edit-link': (e) -> @editLink()
  'outline-editor:remove-link': (e) -> @removeLink()
  'outline-editor:show-link-in-file-manager': (e) -> @showLinkInFileManager()
  'outline-editor:open-link-with-file-manager': (e) -> @openLinkWithFileManager()
  */

  'outline-editor:select-word'(e) { return this.selectWord(); },
  'outline-editor:select-sentence'(e) { return this.selectSentence(); },
  'outline-editor:select-item'(e) { return this.selectItem(); },
  'outline-editor:select-branch'(e) { return this.selectBranch(); },
  'outline-editor:select-all'(e) { return this.selectAll(); },
  'outline-editor:expand-selection'(e) { return this.expandSelection(); },
  'outline-editor:contract-selection'(e) { return this.contractSelection(); }
}
);