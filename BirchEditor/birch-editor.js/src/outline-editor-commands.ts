import type { Item } from 'birch-outline/item';
import Birch from './birch';

// Command handlers are invoked with the dispatching OutlineEditor as `this`
// (contextually any via Commands' CommandCallback).
// TODO(types): narrow `this` once outline-editor.ts converts (C4.5).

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
  'outline-editor:undo'(_e) { return this.undo(); },
  'outline-editor:redo'(_e) { return this.redo(); },
  'outline-editor:backspace'(_e) { return this.backspace(); },
  'outline-editor:insert-tab'(_e) { return this.insertTab(); },
  'outline-editor:insert-backtab'(_e) { return this.insertBacktab(); },
  'outline-editor:newline'(_e) { return this.insertNewline(); },
  'outline-editor:newline-above'(_e) { return this.insertNewlineAbove(); },
  'outline-editor:newline-below'(_e) { return this.insertNewlineBelow(); },
  'outline-editor:newline-without-indent'(_e) { return this.insertNewlineWithoutIndent(); },
  'outline-editor:move-lines-right'(_e) { return this.moveLinesRight(); },
  'outline-editor:move-lines-left'(_e) { return this.moveLinesLeft(); },
  'outline-editor:move-lines-up'(_e) { return this.moveLinesUp(); },
  'outline-editor:move-lines-down'(_e) { return this.moveLinesDown(); },
  'outline-editor:group-lines'(_e) { return this.groupLines(); },
  'outline-editor:duplicate-lines'(_e) { return this.duplicateLines(); },
  'outline-editor:delete-lines'(_e) { return this.deleteLines(); },

  // Outline Commands

  'outline-editor:move-branches-left'(_e) { return this.moveBranchesLeft(); },
  'outline-editor:move-branches-right'(_e) { return this.moveBranchesRight(); },
  'outline-editor:move-branches-up'(_e) { return this.moveBranchesUp(); },
  'outline-editor:move-branches-down'(_e) { return this.moveBranchesDown(); },
  /*
  'outline-editor:delete-branches': (e) -> @deleteBranches(e?.items)
  'outline-editor:promote-child-branches': (e) -> @promoteChildBranches()
  'outline-editor:demote-trailing-sibling-branches': (e) -> @demoteTrailingSiblingBranches()
  'outline-editor:group-branches': (e) -> @groupBranches()
  'outline-editor:duplicate-branches': (e) -> @duplicateBranches()
  */

  // Text Insert Commands

  'outline-editor:insert-date'(_e, completedCallback) { return this.insertDate(completedCallback); },
  'outline-editor:tag-with'(_e, completedCallback) { return this.toggleUserSelectedAttribute(null, true, completedCallback); },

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

  'outline-editor:upper-case'(_e) { return this.upperCase(); },
  'outline-editor:lower-case'(_e) { return this.lowerCase(); },

  // Without an item (a disclosure click passes one) these are fold commands.
  'outline-editor:fold'(e) {
    const detail = e as { item?: Item; allowFoldAncestor?: boolean } | null | undefined;
    if (detail?.item) { return this.fold(detail.item, undefined, detail.allowFoldAncestor); }
    return this.foldCommand(() => this.fold(undefined, undefined, detail?.allowFoldAncestor));
  },
  'outline-editor:fold-completely'(e) {
    const detail = e as { item?: Item } | null | undefined;
    if (detail?.item) { return this.fold(detail.item, true); }
    return this.foldCommand(() => this.fold(undefined, true));
  },
  'outline-editor:expand'(_e) { return this.foldCommand(() => this.expand()); },
  'outline-editor:expand-completely'(_e) { return this.foldCommand(() => this.expand(null, true)); },
  'outline-editor:expand-all'(_e) { return this.foldCommand(() => this.setExpanded(this.hoistedItem.descendants)); },
  'outline-editor:collapse'(_e) { return this.foldCommand(() => this.collapse()); },
  'outline-editor:collapse-completely'(_e) { return this.foldCommand(() => this.collapse(null, true)); },
  'outline-editor:collapse-all'(_e) { return this.foldCommand(() => this.setCollapsed(this.hoistedItem.descendants)); },
  'outline-editor:increase-expansion-level'(_e) { return this.foldCommand(() => this.increaseExpansionLevel()); },
  'outline-editor:decrease-expansion-level'(_e) { return this.foldCommand(() => this.decreaseExpansionLevel()); },
  'outline-editor:home'(_e) { return this.hoistedItem = null; },
  'outline-editor:hoist'(_e) { return this.hoist(); },
  'outline-editor:unhoist'(_e) { return this.unhoist(); },
  'outline-editor:focus-in'(e) { const detail = e as { item?: Item } | null | undefined; return this.focusIn(detail != null ? detail.item : undefined); },
  'outline-editor:focus-out'(_e) { return this.focusOut(); },
  'outline-editor:refresh-search'(_e) { return this.refreshFilter(); },
  /*
  'outline-editor:reveal-item': (e) -> @revealItem()
  'outline-editor:open-link': (e) -> @openLink()
  'outline-editor:copy-link': (e) -> @copyLink()
  'outline-editor:edit-link': (e) -> @editLink()
  'outline-editor:remove-link': (e) -> @removeLink()
  'outline-editor:show-link-in-file-manager': (e) -> @showLinkInFileManager()
  'outline-editor:open-link-with-file-manager': (e) -> @openLinkWithFileManager()
  */

  'outline-editor:select-word'(_e) { return this.selectWord(); },
  'outline-editor:select-sentence'(_e) { return this.selectSentence(); },
  'outline-editor:select-item'(_e) { return this.selectItem(); },
  'outline-editor:select-branch'(_e) { return this.selectBranch(); },
  'outline-editor:select-all'(_e) { return this.selectAll(); },
  'outline-editor:expand-selection'(_e) { return this.expandSelection(); },
  'outline-editor:contract-selection'(_e) { return this.contractSelection(); }
}
);
