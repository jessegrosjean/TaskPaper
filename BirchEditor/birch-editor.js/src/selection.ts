// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS206: Consider reworking classes to avoid initClass
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

let Selection;
import { Item } from 'birch-outline/src/item';

// Public: Read-only selection snapshot from {OutlineEditor::selection}.
//
// This selection can not be changed and will not update when the outline or
// editor selection changes. Use {OutlineEditor::moveSelectionToItems} or
// {OutlineEditor::moveSelectionToRange} to change the editor's selection.
//
// The selection character offsets are always valid, but in some cases the
// selection endpoint {Item}s maybe be null. For instance if the
// {OutlineEditor} has hoisted an item that has no children then the character
// selection will be `0,0`, but {::startItem} and {::endItem} will be `null`.
//
// The {::endItem} end point isn't always the last item in {::selectedItems}.
// For example if {::endItem} doesn't equal {::startItem} and {::endOffset} is
// 0 then {::endItem} isn't included in the selected items because it doesn't
// overlap the selection, it's just an endpoint anchor, not a selcted item.
(Selection = (function() {
  Selection = class Selection {
    static initClass() {
  
      /*
      Section: Selection
      */
  
      // Public: Read-only true if selection start equals end.
      this.prototype.isCollapsed = null;
      Object.defineProperty(this.prototype, 'isCollapsed',
        {get() { return (this.startItem === this.endItem) && (this.startOffset === this.endOffset); }});
  
      // Public: Read-only true if selection starts at item start boundary and ends
      // at item end boundary.
      this.prototype.isFullySelectingItems = null;
      Object.defineProperty(this.prototype, 'isFullySelectingItems', {
        get() {
          if (this.startItem) {
            return (this.startOffset === 0) && (this.endOffset === 0) && (this.endItem === this.startItem.nextItem);
          } else {
            return true;
          }
        }
      }
      );
  
      /*
      Section: Characters
      */
  
      // Public: Read-only selection start character offset.
      this.prototype.start = null;
  
      // Public: Read-only selection end character offset.
      this.prototype.end = null;
  
      // Public: Read-only selection character location offset.
      this.prototype.location = null;
      Object.defineProperty(this.prototype, 'location',
        {get() { return this.start; }});
  
      // Public: Read-only selection character length.
      this.prototype.length = null;
      Object.defineProperty(this.prototype, 'length',
        {get() { return this.end - this.start; }});
  
      /*
      Section: Items
      */
  
      // Public: Read-only selection start {Item} (or null) in outline order.
      this.prototype.startItem = null;
  
      // Public: Read-only text offset in the {::startItem} where selection starts.
      this.prototype.startOffset = undefined;
  
      // Public: Read-only selection endpoint {Item} (or null) in outline order.
      this.prototype.endItem = null;
  
      // Public: Read-only text offset endpoint in {::endItem} or undefined.
      this.prototype.endOffset = undefined;
  
      // Public: Read-only {Array} of {Item}s intersecting the selection. Does not
      // include {::endItem} if {::endItem} doesn't equal {::startItem} and
      // {::endOffset} is 0. Does include all overlapped outline items, including
      // folded and hidden ones, between the start and end items.
      this.prototype.selectedItems = null;
      Object.defineProperty(this.prototype, 'selectedItems', {
        get() {
          const selectedItems = [];
          this.forEachItem((item, location, length, fullySelected) => selectedItems.push(item));
          return selectedItems;
        }
      }
      );
  
      // Public: Read-only {Array} of displayed {Item}s intersecting the selection.
      // Does not include {::endItem} if {::endItem} doesn't equal {::startItem}
      // and {::endOffset} is 0. Does not include items that the selection overlaps
      // but that are hidden in the editor.
      this.prototype.displayedSelectedItems = null;
      Object.defineProperty(this.prototype, 'displayedSelectedItems', {
        get() {
          const results = [];
          for (var each of Array.from(this.selectedItems)) {
            if (this.editor.isDisplayed(each)) {
              results.push(each);
            }
          }
          return results;
        }
      }
      );
  
      // Public: Read-only {Array} of displayed {Item}s intersecting the selection.
      // Does not include {::endItem} if {::endItem} doesn't equal {::startItem}
      // and {::endOffset} is 0. Does include items that overlap the selection by
      // that are not visible.
      this.prototype.displayedAncestorSelectedItems = null;
      Object.defineProperty(this.prototype, 'displayedAncestorSelectedItems', {
        get() {
          const results = [];
          for (var each of Array.from(this.selectedItems)) {
            if (this.editor.getDisplayedSelfOrAncestor(each)) {
              results.push(each);
            }
          }
          return results;
        }
      }
      );
  
      this.prototype.trailingHiddenDescendentItems = null;
      Object.defineProperty(this.prototype, 'trailingHiddenDescendentItems', {
        get() {
          const trailingCollapsed = [];
          const {
            selectedItems
          } = this;
          const last = selectedItems[selectedItems.length - 1];
          const end = last != null ? last.nextBranch : undefined;
          let each = last != null ? last.nextItem : undefined;
          while (each !== end) {
            if (this.editor.isDisplayed(each)) {
              return trailingCollapsed;
            } else {
              trailingCollapsed.push(each);
            }
            each = each.nextItem;
          }
          return trailingCollapsed;
        }
      }
      );
  
      // Public: Read-only {Array} of the common ancestors of {::selectedItems}.
      this.prototype.selectedItemsCommonAncestors = null;
      Object.defineProperty(this.prototype, 'selectedItemsCommonAncestors',
        {get() { return Item.getCommonAncestors(this.selectedItems); }});
    }

    constructor(editor, start, end, startItem, startOffset, endItem, endOffset) {
      this.editor = editor;
      this.start = start;
      this.end = end;
      this.startItem = startItem;
      this.startOffset = startOffset;
      this.endItem = endItem;
      this.endOffset = endOffset;
    }

    static calculatedSelectedItems(editor, startItem, startOffset, endItem, endOffset) {
      const selectedItems = [];
      const callback = (item, location, length, fullySelected) => selectedItems.push(item);
      this.forEachCalculatedSelectedItem(editor, startItem, startOffset, endItem, endOffset, callback);
      return selectedItems;
    }

    static isSelectable(editor, item, previouslySelectedItems) {
      if (editor.isDisplayed(item)) {
        return true;
      } else {
        let each = item != null ? item.parent : undefined;
        while (each && (each !== editor.hoistedItem)) {
          if (previouslySelectedItems.has(each)) {
            return true;
          }
          each = each.parent;
        }
        return false;
      }
    }

    static forEachCalculatedSelectedItem(editor, startItem, startOffset, endItem, endOffset, callback) {
      const previouslySelectedItems = new Set();

      if (startItem === endItem) {
        if (startItem) {
          if (this.isSelectable(editor, startItem, previouslySelectedItems)) {
            previouslySelectedItems.add(startItem);
            return callback(startItem, startOffset, endOffset - startOffset, false);
          }
        }
      } else {
        let each = startItem.nextItem;
        if (this.isSelectable(editor, startItem, previouslySelectedItems)) {
          previouslySelectedItems.add(startItem);
          callback(startItem, startOffset, each.bodyString.length - startOffset, false);
        }
        while (each !== endItem) {
          if (this.isSelectable(editor, each, previouslySelectedItems)) {
            previouslySelectedItems.add(each);
            callback(each, 0, each.bodyString.length, true);
          }
          each = each.nextItem;
        }
        if (endOffset > 0) {
          if (this.isSelectable(editor, endItem, previouslySelectedItems)) {
            previouslySelectedItems.add(endItem);
            return callback(endItem, 0, endOffset, false);
          }
        }
      }
    }

    forEachItem(callback) {
      return Selection.forEachCalculatedSelectedItem(this.editor, this.startItem, this.startOffset, this.endItem, this.endOffset, callback);
    }

    prepareForMove() {
      if (!this.startItem) { return; }
      if ((this.endItem !== this.startItem) && (this.endOffset === 0)) {
        return this.savedFullySelectedEnd = this.endItem.previousItem;
      } else if (this.endOffset === (this.endItem.bodyString.length + 1)) {
        return this.savedFullySelectedEnd = this.endItem;
      }
    }

    restoreAfterMove() {
      if (this.savedFullySelectedEnd) {
        this.endItem = this.savedFullySelectedEnd.nextItem;
        if (this.endItem) {
          this.endOffset = 0;
        } else {
          this.endItem = this.savedFullySelectedEnd;
          this.endOffset = this.savedFullySelectedEnd.bodyString.length + 1;
        }
        return this.savedFullySelectedEnd = undefined;
      }
    }

    selectionByExtendingToItem(editor) {
      if (!this.startItem) {
        return new Selection(this.editor, 0, 0);
      }

      let {
        endItem
      } = this;
      let endOffset = endItem.bodyString.length;

      if (!this.isCollapsed && (this.endOffset === 0)) {
        endOffset = 0;
      } else {
        const {
          nextItem
        } = endItem;
        if (nextItem) {
          endItem = nextItem;
          endOffset = 0;
        }
      }

      return new Selection(this.editor, null, null, this.startItem, 0, endItem, endOffset);
    }

    selectionByExtendingToBranch(editor) {
      if (!this.startItem) {
        return new Selection(this.editor, 0, 0);
      }

      const commonAncestors = this.selectedItemsCommonAncestors;
      const last = commonAncestors[commonAncestors.length - 1].lastBranchItem;
      const next = last.nextItem;
      if (next) {
        return new Selection(this.editor, null, null, commonAncestors[0], 0, next, 0);
      } else {
        return new Selection(this.editor, null, null, commonAncestors[0], 0, last, last.bodyString.length);
      }
    }

    toString() {
      return `${this.start},${this.end}`;
    }
  };
  Selection.initClass();
  return Selection;
})());

export { Selection };
