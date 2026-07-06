// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

import { Item } from 'birch-outline/src/item';

import type { OutlineEditor } from './outline-editor';
type SelectionEditor = OutlineEditor;

export type SelectionItemCallback = (item: Item, location: number, length: number, fullySelected: boolean) => void;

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
class Selection {
  editor: SelectionEditor;

  // Public: Read-only selection start character offset.
  start: number | null;

  // Public: Read-only selection end character offset.
  end: number | null;

  // Public: Read-only selection start {Item} (or null) in outline order.
  startItem: Item | null;

  // Public: Read-only text offset in the {::startItem} where selection starts.
  startOffset: number | undefined;

  // Public: Read-only selection endpoint {Item} (or null) in outline order.
  endItem: Item | null;

  // Public: Read-only text offset endpoint in {::endItem} or undefined.
  endOffset: number | undefined;

  savedFullySelectedEnd?: Item | null;

  constructor(editor: SelectionEditor, start?: number | null, end?: number | null, startItem?: Item | null, startOffset?: number, endItem?: Item | null, endOffset?: number) {
    this.editor = editor;
    this.start = start ?? null;
    this.end = end ?? null;
    this.startItem = startItem ?? null;
    this.startOffset = startOffset;
    this.endItem = endItem ?? null;
    this.endOffset = endOffset;
  }

  /*
  Section: Selection
  */

  // Public: Read-only true if selection start equals end.
  get isCollapsed(): boolean {
    return (this.startItem === this.endItem) && (this.startOffset === this.endOffset);
  }

  // Public: Read-only true if selection starts at item start boundary and ends
  // at item end boundary.
  get isFullySelectingItems(): boolean {
    if (this.startItem) {
      return (this.startOffset === 0) && (this.endOffset === 0) && (this.endItem === this.startItem.nextItem);
    } else {
      return true;
    }
  }

  /*
  Section: Characters
  */

  // Public: Read-only selection character location offset.
  get location(): number | null {
    return this.start;
  }

  // Public: Read-only selection character length.
  get length(): number {
    return this.end! - this.start!;
  }

  /*
  Section: Items
  */

  // Public: Read-only {Array} of {Item}s intersecting the selection. Does not
  // include {::endItem} if {::endItem} doesn't equal {::startItem} and
  // {::endOffset} is 0. Does include all overlapped outline items, including
  // folded and hidden ones, between the start and end items.
  get selectedItems(): Item[] {
    const selectedItems: Item[] = [];
    this.forEachItem((item, _location, _length, _fullySelected) => selectedItems.push(item));
    return selectedItems;
  }

  // Public: Read-only {Array} of displayed {Item}s intersecting the selection.
  // Does not include {::endItem} if {::endItem} doesn't equal {::startItem}
  // and {::endOffset} is 0. Does not include items that the selection overlaps
  // but that are hidden in the editor.
  get displayedSelectedItems(): Item[] {
    const results: Item[] = [];
    for (const each of this.selectedItems) {
      if (this.editor.isDisplayed(each)) {
        results.push(each);
      }
    }
    return results;
  }

  // Public: Read-only {Array} of displayed {Item}s intersecting the selection.
  // Does not include {::endItem} if {::endItem} doesn't equal {::startItem}
  // and {::endOffset} is 0. Does include items that overlap the selection by
  // that are not visible.
  get displayedAncestorSelectedItems(): Item[] {
    const results: Item[] = [];
    for (const each of this.selectedItems) {
      if (this.editor.getDisplayedSelfOrAncestor(each)) {
        results.push(each);
      }
    }
    return results;
  }

  get trailingHiddenDescendentItems(): Item[] {
    const trailingCollapsed: Item[] = [];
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
        trailingCollapsed.push(each!);
      }
      each = each!.nextItem;
    }
    return trailingCollapsed;
  }

  // Public: Read-only {Array} of the common ancestors of {::selectedItems}.
  get selectedItemsCommonAncestors(): Item[] {
    return Item.getCommonAncestors(this.selectedItems);
  }

  static calculatedSelectedItems(editor: SelectionEditor, startItem: Item | null, startOffset: number, endItem: Item | null, endOffset: number): Item[] {
    const selectedItems: Item[] = [];
    const callback: SelectionItemCallback = (item, _location, _length, _fullySelected) => { selectedItems.push(item); };
    this.forEachCalculatedSelectedItem(editor, startItem, startOffset, endItem, endOffset, callback);
    return selectedItems;
  }

  // Structural editor param: ItemBuffer passes itself here (it provides the
  // same isDisplayed/hoistedItem surface as OutlineEditor).
  static isSelectable(editor: { isDisplayed(item: Item | null | undefined): boolean; hoistedItem: Item }, item: Item | null | undefined, previouslySelectedItems: Set<Item>): boolean {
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

  static forEachCalculatedSelectedItem(editor: SelectionEditor, startItem: Item | null, startOffset: number | undefined, endItem: Item | null, endOffset: number | undefined, callback: SelectionItemCallback): void {
    const previouslySelectedItems = new Set<Item>();

    if (startItem === endItem) {
      if (startItem) {
        if (this.isSelectable(editor, startItem, previouslySelectedItems)) {
          previouslySelectedItems.add(startItem);
          callback(startItem, startOffset!, endOffset! - startOffset!, false);
        }
      }
    } else {
      let each = startItem!.nextItem;
      if (this.isSelectable(editor, startItem, previouslySelectedItems)) {
        previouslySelectedItems.add(startItem!);
        // NOTE: Preserved from the original — the start item's reported
        // length is computed from the NEXT item's bodyString, not the start
        // item's own.
        callback(startItem!, startOffset!, each!.bodyString.length - startOffset!, false);
      }
      while (each !== endItem) {
        if (this.isSelectable(editor, each, previouslySelectedItems)) {
          previouslySelectedItems.add(each!);
          callback(each!, 0, each!.bodyString.length, true);
        }
        each = each!.nextItem;
      }
      if (endOffset! > 0) {
        if (this.isSelectable(editor, endItem, previouslySelectedItems)) {
          previouslySelectedItems.add(endItem!);
          callback(endItem!, 0, endOffset!, false);
        }
      }
    }
  }

  forEachItem(callback: SelectionItemCallback): void {
    Selection.forEachCalculatedSelectedItem(this.editor, this.startItem, this.startOffset, this.endItem, this.endOffset, callback);
  }

  prepareForMove(): void {
    if (!this.startItem) { return; }
    if ((this.endItem !== this.startItem) && (this.endOffset === 0)) {
      this.savedFullySelectedEnd = this.endItem!.previousItem;
    } else if (this.endOffset === (this.endItem!.bodyString.length + 1)) {
      this.savedFullySelectedEnd = this.endItem;
    }
  }

  restoreAfterMove(): void {
    if (this.savedFullySelectedEnd) {
      this.endItem = this.savedFullySelectedEnd.nextItem;
      if (this.endItem) {
        this.endOffset = 0;
      } else {
        this.endItem = this.savedFullySelectedEnd;
        this.endOffset = this.savedFullySelectedEnd.bodyString.length + 1;
      }
      this.savedFullySelectedEnd = undefined;
    }
  }

  selectionByExtendingToItem(_editor?: SelectionEditor): Selection {
    if (!this.startItem) {
      return new Selection(this.editor, 0, 0);
    }

    let {
      endItem
    } = this;
    let endOffset = endItem!.bodyString.length;

    if (!this.isCollapsed && (this.endOffset === 0)) {
      endOffset = 0;
    } else {
      const {
        nextItem
      } = endItem!;
      if (nextItem) {
        endItem = nextItem;
        endOffset = 0;
      }
    }

    return new Selection(this.editor, null, null, this.startItem, 0, endItem, endOffset);
  }

  selectionByExtendingToBranch(_editor?: SelectionEditor): Selection {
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

  toString(): string {
    return `${this.start},${this.end}`;
  }
}

export { Selection };
