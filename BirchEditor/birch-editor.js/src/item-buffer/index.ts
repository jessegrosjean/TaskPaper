import { Outline } from 'birch-outline/outline';
import { Item } from 'birch-outline/item';
import { Mutation } from 'birch-outline/mutation';
import { ItemSerializer } from 'birch-outline/item-serializer';
import { assert } from 'birch-outline/util';
import type { SpanBufferChangeEvent } from 'birch-outline/span-buffer';
import type { Range, SerializationOptions } from 'birch-outline/types';
import type { Disposable } from 'event-kit';
import { CompositeDisposable } from 'event-kit';
import { LineBuffer } from '../line-buffer';
import type { LineSpan } from '../line-buffer/line-span';
import { Selection } from '../selection';
import { ItemSpan } from './item-span';
import Birch from '../birch';

import type { OutlineEditor } from '../outline-editor';
type ItemBufferEditor = OutlineEditor;

export type ItemExpandedState = 'expanded' | 'filtered' | 'collapsed' | 'leaf';

export interface ItemBufferState {
  hoistedItem?: Item | null;
  focusedItem?: Item | null;
  itemPathFilter?: string | null;
  displayedItems?: Item[];
}

class ItemBuffer extends LineBuffer {
  outline: Outline;
  // Undefined only when specs construct a bare buffer; the editor always
  // passes itself.
  editor: ItemBufferEditor | undefined;
  isUpdatingIndex: number;
  isUpdatingOutline: number;
  ignoreItemsAddedToOutline: number;
  _bufferState: ItemBufferState;
  _collapsedItems: Set<Item>;
  _itemsToExpansionStateCache: Map<Item, ItemExpandedState>;
  _invalidateItemCalculatedStyles: Set<Item> | null;
  // Created by the bufferState setter; hoistedItem (or bufferState) is always
  // assigned right after construction, before any span lookups.
  _itemsToItemSpansMap!: Map<Item, ItemSpan>;
  subscriptions: CompositeDisposable;

  constructor(outline: Outline, editor?: ItemBufferEditor) {
    // Assignments moved after super(): ES6 forbids `this` before super,
    // and the LineBuffer/SpanBuffer constructors don't read these fields.
    super();
    this.outline = outline;
    this.editor = editor;
    this.isUpdatingIndex = 0;
    this.isUpdatingOutline = 0;
    this.ignoreItemsAddedToOutline = 0;

    this._bufferState = {};
    this._collapsedItems = new Set();
    this._itemsToExpansionStateCache = new Map();
    this._invalidateItemCalculatedStyles = null;

    this.subscriptions = new CompositeDisposable();
    this.subscriptions.add(this.outline.onDidBeginChanges(this._outlineDidBeginChanges.bind(this)));
    this.subscriptions.add(this.outline.onDidChange(this._outlineDidChange.bind(this)));
    this.subscriptions.add(this.outline.onDidEndChanges(this._outlineDidEndChanges.bind(this)));
    this.subscriptions.add(this.outline.onDidDestroy(() => this.destroy()));

    this.outline.retain();
  }

  destroy(): void {
    if (!this.destroyed) {
      this.subscriptions.dispose();
      super.destroy();
      this.outline.release();
    }
  }

  /*
  Section: Buffer State
  */

  get hoistedItem(): Item {
    return this.bufferState.hoistedItem!;
  }

  set hoistedItem(hoistedItem: Item | null | undefined) {
    this.bufferState = {hoistedItem};
  }

  get focusedItem(): Item | null | undefined {
    return this.bufferState.focusedItem;
  }

  set focusedItem(focusedItem: Item | null | undefined) {
    this.bufferState = {focusedItem};
  }

  // The setter normalizes missing filters to '', so post-construction reads
  // always see a string.
  get itemPathFilter(): string {
    return this.bufferState.itemPathFilter!;
  }

  set itemPathFilter(itemPathFilter: string | null | undefined) {
    this.bufferState = {itemPathFilter};
  }

  get bufferState(): ItemBufferState {
    return this._bufferState;
  }

  set bufferState(bufferState: ItemBufferState) {
    const {
      outline
    } = this;

    const prevHoistedItem: Item | null | undefined = this.bufferState.hoistedItem;
    const prevFocusedItem = this.bufferState.focusedItem;
    const prevItemPathFilter = this.bufferState.itemPathFilter;

    //if bufferState.focusedItem is null or bufferState.hoistedItem is null
    //  bufferState.hoistedItem = outline.root
    //  bufferState.focusedItem = null

    if (bufferState.focusedItem) {
      if (bufferState.focusedItem.isOutlineRoot) {
        bufferState.hoistedItem = bufferState.focusedItem;
        bufferState.focusedItem = null;
      } else {
        bufferState.hoistedItem = bufferState.focusedItem.parent;
      }
    }

    if (bufferState.hoistedItem) {
      if (Birch.preferences.get('BMaintainItemPathFilterWhenHoisting')) {
        if (bufferState.itemPathFilter == null) { bufferState.itemPathFilter = prevItemPathFilter; }
      }
    } else {
      if (Birch.preferences.get('BMaintainHoistedItemWhenFiltering')) {
        bufferState.hoistedItem = prevHoistedItem != null ? prevHoistedItem : outline.root;
        bufferState.focusedItem = prevFocusedItem;
      } else {
        bufferState.hoistedItem = outline.root;
        bufferState.focusedItem = null;
      }
    }

    assert(bufferState.hoistedItem!.outline === this.outline);
    assert(bufferState.hoistedItem!.isInOutline);
    if (bufferState.focusedItem) {
      assert(bufferState.focusedItem.isInOutline);
      assert(bufferState.focusedItem.parent === bufferState.hoistedItem);
    }

    if (bufferState.hoistedItem == null) { bufferState.hoistedItem = null; }
    if (bufferState.focusedItem == null) { bufferState.focusedItem = null; }
    if (bufferState.itemPathFilter == null) { bufferState.itemPathFilter = ''; }

    const {
      displayedItems
    } = bufferState;
    delete bufferState.displayedItems;

    this._bufferState = bufferState;
    this._itemsToItemSpansMap = new Map();

    this.updateIndex(() => {
      this.removeSpans(0, this.getSpanCount());

      if (displayedItems) {
        this.insertSpans(0, displayedItems.map(each => this.createSpanForItem(each)));
      } else {
        this.insertSpans(0, this._buildBufferItemsList().map(each => this.createSpanForItem(each)));
      }

      if (this.emitter) {
        if (this.hoistedItem !== prevHoistedItem) {
          this.emitter.emit('did-change-hoisted-item', this.hoistedItem);
        }
        if (this.focusedItem !== prevFocusedItem) {
          this.emitter.emit('did-change-focused-item', this.focusedItem);
        }
        if (this.itemPathFilter !== prevItemPathFilter) {
          this.emitter.emit('did-change-item-path-filter', this.itemPathFilter);
        }
      }
    });

    if (this.editor != null) { this.editor.invalidateRestorableState(); }
  }

  get displayedItems(): Item[] {
    const items: Item[] = [];
    this.iterateLines(0, this.getLineCount(), each => { items.push((each as ItemSpan).item); });
    return items;
  }

  get firstDisplayedItem(): Item | null | undefined {
    return this.getNextDisplayedItem(this.hoistedItem);
  }

  get lastDisplayedItem(): Item | null | undefined {
    const last = this.hoistedItem.lastBranchItem;
    if (this.isDisplayed(last)) {
      return last;
    } else {
      return this.getPreviousDisplayedItem(last);
    }
  }

  /*
  Section: Changes
  */

  beginChanges(changeEvent?: SpanBufferChangeEvent): void {
    if (!this.isUpdatingIndex && !this.isUpdatingOutline) {
      throw new Error('Must first call @beginUpdatingIndex or @beginUpdatingOutline before making changes to item buffer');
    }
    if (this.changing === 0) {
      this._invalidateItemCalculatedStyles = new Set();
    }
    super.beginChanges(changeEvent);
  }

  endChanges(): void {
    if (!this.isUpdatingIndex && !this.isUpdatingOutline) {
      throw new Error('Must first call @beginUpdatingIndex or @beginUpdatingOutline before making changes to item buffer');
    }
    if (this.changing === 1) {
      this._invalidateItemCalculatedStyles!.forEach(each => {
        this._itemsToExpansionStateCache.delete(each);
        if (this.editor != null) { this.editor.invalidateItem(each, null); }
      });
    }

    super.endChanges();
  }

  beginUpdatingIndex(): void {
    if (this.isUpdatingOutline) {
      throw new Error('Can not update index at same time as outline');
    }
    this.isUpdatingIndex++;
    this.beginChanges();
  }

  endUpdatingIndex(): void {
    this.endChanges();
    this.isUpdatingIndex--;
    if (this.isUpdatingIndex === 0) {
      this._validateBufferState();
    }
  }

  updateIndex(callback: () => void): void {
    this.beginUpdatingIndex();
    callback();
    this.endUpdatingIndex();
  }

  beginUpdatingOutline(): void {
    if (this.isUpdatingIndex) {
      throw new Error('Can not update outline at same time as index');
    }
    this.isUpdatingOutline++;
    this.outline.beginChanges();
    this.beginChanges();
  }

  endUpdatingOutline(): void {
    this.endChanges();
    if (!this.hoistedItem.isInOutline) {
      this.hoistedItem = this.outline.root;
    }
    this.outline.endChanges();
    this.isUpdatingOutline--;
    if (this.isUpdatingOutline === 0) {
      this._validateBufferState();
    }
  }

  updateOutline(callback: () => void): void {
    this.beginUpdatingOutline();
    callback();
    this.endUpdatingOutline();
  }

  _validateBufferState(): void {
    if (!this.hoistedItem.isInOutline) {
      this.hoistedItem = this.outline.root;
    }
    const focusedItem = this.focusedItem;
    if (focusedItem) {
      if (focusedItem.parent !== this.hoistedItem) {
        this._bufferState.focusedItem = null;
        this.emitter!.emit('did-change-focused-item', this.focusedItem);
      }
    }
  }

  /*
  Section: Events
  */

  onWillProcessOutlineMutation(callback: (mutation: Mutation) => void): Disposable {
    return this._getEmitter().on('will-process-outline-mutation', callback);
  }

  onDidProcessOutlineMutation(callback: (mutation: Mutation) => void): Disposable {
    return this._getEmitter().on('did-process-outline-mutation', callback);
  }

  onDidChangeHoistedItem(callback: (hoistedItem: Item) => void): Disposable {
    return this._getEmitter().on('did-change-hoisted-item', callback);
  }

  onDidChangeFocusedItem(callback: (focusedItem: Item | null | undefined) => void): Disposable {
    return this._getEmitter().on('did-change-focused-item', callback);
  }

  onDidChangeItemPathFilter(callback: (itemPathFilter: string) => void): Disposable {
    return this._getEmitter().on('did-change-item-path-filter', callback);
  }

  _buildBufferItemsList(): Item[] {
    let localRoot;
    const itemsList = [];

    if (this.focusedItem) {
      localRoot = this.focusedItem;
      itemsList.push(this.focusedItem);
    } else {
      localRoot = this.hoistedItem;
    }

    if (this.itemPathFilter) {
      for (const each of this._buildMatchedItemsList(localRoot)) {
        itemsList.push(each);
      }
    } else {
      for (const each of this._buildExpandedItemsList(localRoot)) {
        itemsList.push(each);
      }
    }
    return itemsList;
  }

  _buildMatchedItemsList(item: Item): Item[] {
    const matchedList: Item[] = [];
    const matchedSet = new Set<Item>();
    const {
      outline
    } = item;
    for (const each of outline.evaluateItemPath(this.itemPathFilter, item, {root: item})) {
      if ((each !== item) && item.contains(each)) {
        let ancestor = each.parent;
        const ancestorInsertIndex = matchedList.length;
        while (ancestor !== item) {
          if (matchedSet.has(ancestor!)) {
            break;
          } else {
            matchedList.splice(ancestorInsertIndex, 0, ancestor!);
            matchedSet.add(ancestor!);
          }
          ancestor = ancestor!.parent;
        }
        matchedList.push(each);
        matchedSet.add(each);
      }
    }
    return matchedList;
  }

  _buildExpandedItemsList(item: Item): Item[] {
    const expandedList: Item[] = [];
    let each = item.firstChild;
    const end = item.nextBranch;
    while (each && (each !== end)) {
      expandedList.push(each);
      if ((each === this.focusedItem) || !this._collapsedItems.has(each)) {
        each = each.nextItem;
      } else {
        each = each.nextBranch;
      }
    }
    return expandedList;
  }

  _outlineDidBeginChanges(): void {
    if (this.isUpdatingOutline) {
      return;
    }
    this.beginUpdatingIndex();
  }

  _outlineDidChange(mutation: Mutation): void {
    if (this.isUpdatingOutline) {
      this._invalidateItemCalculatedStyles!.add(mutation.target);
      return;
    }

    if (this.emitter != null) {
      this.emitter.emit('will-process-outline-mutation', mutation);
    }
    this.updateIndex(() => {
      const {
        target
      } = mutation;
      switch (mutation.type) {
        case Mutation.BODY_CHANGED: {
          const itemSpan = this.getItemSpanForItem(target);
          if (itemSpan) {
            const localLocation = mutation.insertedTextLocation!;
            const insertedString = target.bodyString.substr(localLocation, mutation.insertedTextLength!);
            const location = itemSpan.getLocation() + localLocation;
            this.replaceRange(location, mutation.replacedText!.length, insertedString);
          }
          break;
        }

        case Mutation.CHILDREN_CHANGED:
          if (mutation.removedItems!.length) {
            this._outlineDidRemoveItems(target, mutation.getFlattendedRemovedItems());
          }
          if (mutation.addedItems!.length) {
            this._outlineDidAddItems(target, mutation.addedItems!);
          }
          break;
      }
      this._invalidateItemCalculatedStyles!.add(mutation.target);
    });
    if (this.emitter != null) { this.emitter.emit('did-process-outline-mutation', mutation); }
  }

  _outlineDidRemoveItems(target: Item, removedDescendants: Item[]): void {
    let removeStartIndex: number | undefined = undefined;
    let removeCount = 0;

    const removeRangeIfDefined = () => {
      this.removeLines(removeStartIndex!, removeCount);
      removeStartIndex = undefined;
      removeCount = 0;
    };

    for (const each of removedDescendants) {
      const itemSpan = this.getItemSpanForItem(each);
      if (itemSpan) {
        if (removeStartIndex == null) { removeStartIndex = itemSpan.getSpanIndex(); }
        removeCount++;
      } else if (removeStartIndex) {
        removeRangeIfDefined();
      }
    }
    removeRangeIfDefined();
  }

  _outlineDidAddItems(target: Item, addedChildren: Item[]): void {
    // Figure out of an item added in the outline should also get added to the
    // visible buffer. Also update visible buffer styles.
    if (this.ignoreItemsAddedToOutline) {
      return;
    }

    const firstAdded = addedChildren[0];
    const insertAfter = firstAdded.previousSibling;
    const lastAdded = addedChildren[addedChildren.length - 1];
    const insertBefore = lastAdded.nextSibling;
    let pass = false;

    if (this.isDisplayed(insertAfter)) {
      pass = true;
    } else if (this.isDisplayed(insertBefore)) {
      pass = true;
    } else {
      if ((target === this.hoistedItem) || this.isDisplayed(target)) {
        if (!this._collapsedItems.has(target) && (target.firstChild === firstAdded) && (target.lastChild === lastAdded)) {
          pass = true;
        }
      }
    }

    if (!pass) { return; }

    const addedItemSpans: ItemSpan[] = [];
    for (const each of addedChildren) {
      addedItemSpans.push(this.createSpanForItem(each));
      if (this.isExpanded(each)) {
        for (const eachExpanded of this._buildExpandedItemsList(each)) {
          addedItemSpans.push(this.createSpanForItem(eachExpanded));
        }
      }
    }

    if (addedItemSpans.length) {
      let insertBeforeLine: ItemSpan | undefined;
      let insertIndex;
      let insertBeforeItem = addedItemSpans[addedItemSpans.length - 1].item.nextItem;
      while (insertBeforeItem && !(insertBeforeLine = this.getItemSpanForItem(insertBeforeItem))) {
        insertBeforeItem = insertBeforeItem.nextItem;
      }
      if (insertBeforeLine) {
        insertIndex = insertBeforeLine.getSpanIndex();
      } else {
        let insertAfterLine: ItemSpan | undefined;
        let insertAfterItem = addedItemSpans[0].item.previousItem;
        while (insertAfterItem && !(insertAfterLine = this.getItemSpanForItem(insertAfterItem))) {
          insertAfterItem = insertAfterItem.nextItem;
        }
        if (insertAfterLine) {
          insertIndex = insertAfterLine.getSpanIndex() + 1;
        } else {
          insertIndex = this.getLineCount();
        }
      }
      this.insertSpans(insertIndex, addedItemSpans);
    }
  }

  _outlineDidEndChanges(): void {
    if (this.isUpdatingOutline) {
      return;
    }
    this.endUpdatingIndex();
  }

  /*
  Section: Buffer Expansion State
  */

  isExpanded(item: Item | null | undefined): boolean {
    return this.getItemExpandedState(item) === 'expanded';
  }

  isFiltered(item: Item | null | undefined): boolean {
    return this.getItemExpandedState(item) === 'filtered';
  }

  isCollapsed(item: Item | null | undefined): boolean {
    return this.getItemExpandedState(item) === 'collapsed';
  }

  isExplicitlyCollapsed(item: Item): boolean {
    return this._collapsedItems.has(item);
  }

  getItemExpandedState(item: Item | null | undefined): ItemExpandedState | undefined {
    if (!item) { return; }
    let state = this._itemsToExpansionStateCache.get(item);
    if (!state) {
      if (item != null ? item.hasChildren : undefined) {
        if (this.isDisplayed(item)) {
          let childrenShowing = false;
          let childrenHiding = false;
          let each = item.firstChild;
          while (each && !(childrenShowing && childrenHiding)) {
            if (this.isDisplayed(each)) {
              childrenShowing = true;
            } else {
              childrenHiding = true;
            }
            each = each.nextSibling;
          }
          if (childrenHiding) {
            if (childrenShowing) {
              state = 'filtered';
            } else {
              state = 'collapsed';
            }
          } else {
            state = 'expanded';
          }
        } else {
          if (this._collapsedItems.has(item)) {
            state = 'collapsed';
          } else {
            state = 'expanded';
          }
        }
      } else {
        state = 'leaf';
      }
    }

    this._itemsToExpansionStateCache.set(item, state);

    return state;
  }

  // NOTE: the completely param has never been read (preserved from the
  // original CoffeeScript, where it defaulted to false and was ignored).
  // Returns true when any item's expanded state changed.
  setExpandedState(items: Item[], state: boolean, _completely?: boolean): boolean {
    let changed = false;
    this.updateIndex(() => {
      const parents: Item[] = [];
      for (const each of items) {
        if (each.hasChildren) {
          parents.push(each);
        }
      }
      // NOTE: The original comparator returns a boolean (0/1 after coercion),
      // never -1 — preserved exactly via Number().
      parents.sort((a, b) => Number(a.depth < b.depth));

      for (const each of parents) {
        const branchDisplayState = this.getItemExpandedState(each);
        if ((branchDisplayState === 'filtered') || (state && (branchDisplayState === 'collapsed')) || (!state && (branchDisplayState === 'expanded'))) {
          changed = true;
          this._invalidateItemCalculatedStyles!.add(each);
          if (state) {
            this._collapsedItems.delete(each);
            this._insertNeededDescendantLines(each);
          } else {
            this._collapsedItems.add(each);
            this._removeDescendantLines(each);
          }
        }
      }

      if (state) {
        // If expanding make sure to remove any leaf children.
        for (const each of items) {
          if (!each.hasChildren) {
            this._collapsedItems.delete(each);
          }
        }
      }
    });

    if (this.editor != null) { this.editor.invalidateRestorableState(); }
    return changed;
  }

  _insertNeededDescendantLines(item: Item): void {
    this._removeDescendantLines(item);
    const itemSpan = this.getItemSpanForItem(item);
    if (itemSpan) {
      this.insertLines(itemSpan.getSpanIndex() + 1, this._buildExpandedItemsList(item).map((each) => this.createSpanForItem(each)));
    }
  }

  _removeDescendantLines(item: Item): void {
    const itemSpan = this.getItemSpanForItem(item);
    if (itemSpan) {
      const startIndex = itemSpan.getSpanIndex() + 1;
      let endIndex = startIndex;
      let each = item.firstChild;
      const end = item.nextBranch;
      while (each !== end) {
        if (this.isDisplayed(each)) {
          endIndex++;
        }
        each = each!.nextItem;
      }
      this.removeLines(startIndex, endIndex - startIndex);
    }
  }

  /*
  Section: Buffer Display State
  */

  isDisplayed(item: Item | null | undefined): boolean {
    return !!this.getItemSpanForItem(item);
  }

  forceDisplayed(items: Item | Item[], showAncestors?: boolean): void {
    if (showAncestors == null) { showAncestors = false; }
    if (!Array.isArray(items)) {
      items = [items];
    }

    this.updateIndex(() => {
      for (const item of items as Item[]) {
        assert(item.isInOutline, 'force displayed item must be in outline.');
        assert(this.hoistedItem.contains(item), 'force displayed item must descend from hoisted item.');

        let eachAncestor = item;
        while ((eachAncestor !== this.hoistedItem) && !this.isDisplayed(eachAncestor)) {
          let each = eachAncestor.previousItem;
          while (each && (each !== this.hoistedItem)) {
            const eachItemSpan = this.getItemSpanForItem(each);
            if (eachItemSpan) {
              this.insertLines(eachItemSpan.getSpanIndex() + 1, [this.createSpanForItem(eachAncestor)]);
              break;
            }
            each = each.previousItem;
          }
          if (!each || (each === this.hoistedItem)) {
            this.insertLines(0, [this.createSpanForItem(eachAncestor)]);
          }

          if (showAncestors) {
            eachAncestor = eachAncestor.parent!;
          } else {
            eachAncestor = this.hoistedItem;
          }
        }
      }
    });
  }

  // NOTE: the hideDescendants param has never been read (preserved from the
  // original CoffeeScript, where it defaulted to false and was ignored).
  forceHidden(items: Item | Item[], _hideDescendants?: boolean): void {
    if (!Array.isArray(items)) {
      items = [items];
    }

    this.updateIndex(() => {
      for (const each of items as Item[]) {
        const eachItemSpan = this.getItemSpanForItem(each);
        if (eachItemSpan) {
          this.removeLines(eachItemSpan.getSpanIndex(), 1);
        }
      }
    });
  }

  getDisplayedAncestor(item: Item | null | undefined): Item | null | undefined {
    if (!item) { return null; }
    let ancestor = item.parent;
    while (ancestor) {
      if (this.isDisplayed(ancestor)) {
        return ancestor;
      }
      ancestor = ancestor.parent;
    }
  }

  getDisplayedSelfOrAncestor(item: Item | null | undefined): Item | null | undefined {
    if (!item) { return null; }
    if (this.isDisplayed(item)) {
      return item;
    }
    return this.getDisplayedAncestor(item);
  }

  getPreviousDisplayedSibling(item: Item | null | undefined): Item | null | undefined {
    if (!item) { return null; }
    item = item.previousSibling;
    while (item) {
      if (this.isDisplayed(item)) {
        return item;
      }
      item = item.previousSibling;
    }
  }

  getNextDisplayedSibling(item: Item | null | undefined): Item | null | undefined {
    if (!item) { return null; }
    item = item.nextSibling;
    while (item) {
      if (this.isDisplayed(item)) {
        return item;
      }
      item = item.nextSibling;
    }
  }

  getNextDisplayedItem(item: Item | null | undefined): Item | null | undefined {
    if (!item) { return null; }
    item = item.nextItem;
    while (item) {
      if (this.isDisplayed(item)) {
        return item;
      }
      item = item.nextItem;
    }
  }

  getPreviousDisplayedItem(item: Item | null | undefined): Item | null | undefined {
    if (!item) { return null; }
    item = item.previousItem;
    while (item) {
      if (this.isDisplayed(item)) {
        return item;
      }
      item = item.previousItem;
    }
  }

  getFirstDisplayedDescendant(item: Item | null | undefined): Item | null | undefined {
    if (!item) { return null; }
    const end = item.nextBranch;
    let each = item.nextItem;
    while (each !== end) {
      if (this.isDisplayed(each)) {
        return each;
      }
      each = each!.nextItem;
    }
  }

  getLastDisplayedDescendant(item: Item | null | undefined): Item | null | undefined {
    if (!item) { return null; }
    let each = item.lastBranchItem;
    while (each !== item) {
      if (this.isDisplayed(each)) {
        return each;
      }
      each = each.previousItem!;
    }
  }

  getFirstDisplayedDescendantOrSelf(item: Item | null | undefined): Item | null | undefined {
    return this.getFirstDisplayedDescendant(item) ?? item;
  }

  getLastDisplayedDescendantOrSelf(item: Item | null | undefined): Item | null | undefined {
    return this.getLastDisplayedDescendant(item) ?? item;
  }

  getDisplayedBodyCharacterRange(item: Item | string | null | undefined): Range | null {
    if (typeof item === 'string') {
      item = this.outline.getItemForID(item);
    }

    const itemSpan = this.getItemSpanForItem(item);
    if (itemSpan) {
      return {
        location: itemSpan.getLocation(),
        length: itemSpan.getLength() - 1 // trim trailing \n
      };
    } else {
      return null;
    }
  }

  getDisplayedBranchCharacterRange(item: Item | string | null | undefined): Range | null {
    if (typeof item === 'string') {
      item = this.outline.getItemForID(item);
    }

    const startItemSpan = this.getItemSpanForItem(item);
    if (startItemSpan) {
      const endItemSpan = this.getItemSpanForItem(this.getLastDisplayedDescendantOrSelf(item))!;
      const start = startItemSpan.getLocation();
      const end = endItemSpan.getLocation() + endItemSpan.getLength();
      return {
        location: start,
        length: end - start
      };
    } else {
      return null;
    }
  }

  /*
  Section: Characters
  */

  getItemOffsetForLocation(location: number): { item: Item | undefined; offset: number | undefined } {
    const length = this.getLength();
    if (location === -1) {
      location = length;
    }
    location = Math.min(Math.max(location, 0), length);
    const spanInfo = this.getSpanInfoAtLocation(location, true);
    if (location === length) {
      let item = spanInfo != null ? (spanInfo.span as ItemSpan).item : undefined;
      if (item) {
        let each = item.nextItem;
        while (each && this.getDisplayedSelfOrAncestor(each)) {
          item = each;
          each = each.nextItem;
        }
        return {
          item,
          offset: item.bodyString.length + 1
        };
      }
    }
    return {
      item: (spanInfo != null ? (spanInfo.span as ItemSpan).item : undefined),
      offset: (spanInfo != null ? spanInfo.location : undefined)
    };
  }

  getLocationForItemOffset(item: Item | null | undefined, offset: number): number {
    let visibleItem = item;
    while (visibleItem && !this.isDisplayed(visibleItem)) {
      visibleItem = visibleItem.previousItem;
    }
    if (visibleItem !== item) {
      offset = (visibleItem != null ? visibleItem.bodyString.length : undefined)! + 1;
      if (!visibleItem) {
        return 0;
      }
    }
    return this.getItemSpanForItem(visibleItem)!.getLocation() + offset;
  }

  replaceRange(location: number, length: number, string: string, lineSpans?: LineSpan[] | null): void {
    if ((location < 0) || ((location + length) > this.getLength())) {
      throw new Error(`Invalide text range: ${location}-${location + length}`);
    }

    if (lineSpans) {
      for (const each of lineSpans) {
        // NOTE: Preserved from the original — isInOutline doesn't exist on
        // spans (it lives on each.item), so this assert has always passed
        // unconditionally. Enabling the intended check could throw on live
        // paste paths, so it stays as-is.
        assert(!(each as unknown as { isInOutline?: boolean }).isInOutline, 'Inserted items must be deteched first');
      }
    }

    this.groupChanges(undefined, () => {
      const selection = this.editor != null ? this.editor.selection : undefined;

      if ((length > 0) && selection && (selection.location === location) && (selection.length === length)) {
        const start = this.getItemOffsetForLocation(location);
        const startItem = start != null ? start.item : undefined;
        const end = this.getItemOffsetForLocation(location + length);
        const endItem = end != null ? end.item : undefined;

        // If end item isn't visible then selection reaches end of buffer but
        // there are trailing items with visible ancestors. They should be
        // replaced in this case.
        let endItemOrNull: Item | null | undefined = endItem;
        if (!this.isDisplayed(endItem)) {
          assert((location + length) === this.getLength(), 'can only happen at end of buffer');
          endItemOrNull = this.hoistedItem.nextBranch;
        }

        const previouslySelectedItems = new Set<Item>();
        const hiddenItems: Item[] = [];
        let each: Item | null | undefined = startItem;
        while (each !== endItemOrNull) {
          if (this.isDisplayed(each)) {
            previouslySelectedItems.add(each!);
          } else if (Selection.isSelectable(this, each!, previouslySelectedItems)) {
            previouslySelectedItems.add(each!);
            hiddenItems.push(each!);
          }
          each = each!.nextItem;
        }
        this.outline.removeItems(hiddenItems);
      }

      // (The original reached the grandparent implementation through
      // prototype.__proto__; super in this arrow binds the same way.)
      super.replaceRange(location, length, string, lineSpans);
    });
  }

  /*
  Character attributes
  */

  getAttributedString(spanIndex: number, count: number): { string: string; attributes: Record<string, unknown> }[] {
    const runSpans: { string: string; attributes: Record<string, unknown> }[] = [];
    for (const each of this.getSpans(spanIndex, count) as ItemSpan[]) {
      const spanString = each.getString();

      const {
        item
      } = each;
      const itemAttributes = {
        id: item.id,
        parentID: item.parent!.id,
        attributes: item.attributes
      };

      const body = item.bodyHighlightedAttributedString;
      const bodyRunBuffer = body.runBuffer;
      if (bodyRunBuffer) {
        bodyRunBuffer.iterateRuns(0, bodyRunBuffer.getRunCount(), function(run) {
          const attributes: Record<string, unknown> = Object.assign({}, run.attributes);
          attributes.item = itemAttributes;
          runSpans.push({
            string: run.string,
            attributes
          });
        });
        if (body.length !== spanString.length) {
          runSpans.push({
            string: '\n',
            attributes: ({item: itemAttributes})
          });
        }
      } else {
        runSpans.push({
          string: spanString,
          attributes: ({item: itemAttributes})
        });
      }
    }
    return runSpans;
  }

  getAttributesAtIndex(location: number, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): Record<string, unknown> {
    const start = this.getSpanInfoAtLocation(location, true)!;
    const attributes = (start.span as ItemSpan).item.getBodyAttributesAtIndex(start.location!, effectiveRange, longestEffectiveRange);
    if (effectiveRange) {
      effectiveRange.location! += start.spanLocation;
    }
    if (longestEffectiveRange) {
      longestEffectiveRange.location! += start.spanLocation;
    }
    return attributes;
  }

  getBodyAttributeAtIndex(attribute: string, location: number, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): unknown {
    const start = this.getSpanInfoAtLocation(location, true)!;
    // NOTE: The original called getBodyAttributesAtIndex (plural), passing
    // the attribute name where that method expects a character index — it
    // could never have answered correctly. No callers anywhere; the singular
    // per-attribute lookup is the evident intent.
    const value = (start.span as ItemSpan).item.getBodyAttributeAtIndex(attribute, start.location!, effectiveRange, longestEffectiveRange);
    if (effectiveRange) {
      effectiveRange.location! += start.spanLocation;
    }
    if (longestEffectiveRange) {
      longestEffectiveRange.location! += start.spanLocation;
    }
    return value;
  }

  setAttributesInRange(_attributes: Record<string, unknown>, _location: number, _length: number): void {}

  addAttributeInRange(_attribute: string, _value: unknown, _location: number, _length: number): void {}

  addAttributesInRange(_attributes: Record<string, unknown>, _location: number, _length: number): void {}

  removeAttributeInRange(_attribute: string, _location: number, _length: number): void {}

  /*
  Section: Serialization
  */

  serializeRange(location: number, length: number, options?: SerializationOptions): string {
    if (options == null) { options = {}; }
    const startItemOffset = this.getItemOffsetForLocation(location);
    const endItemOffset = this.getItemOffsetForLocation(location + length);
    const startItem = startItemOffset.item;
    let startOffset = startItemOffset.offset;
    const endItem = endItemOffset.item;
    let endOffset = endItemOffset.offset;
    const previouslySelectedItems = new Set<Item>();
    const serializeItems: Item[] = [];

    const shouldSerializeItem = (item: Item | undefined): boolean => {
      if (options!.onlyDisplayed) {
        return this.isDisplayed(item);
      } else {
        if (Selection.isSelectable(this, item!, previouslySelectedItems)) {
          previouslySelectedItems.add(item!);
          return true;
        } else {
          return false;
        }
      }
    };

    let each: Item | null | undefined = startItem;
    const stopItem = endItem!.nextItem;
    while (each !== stopItem) {
      if (shouldSerializeItem(each ?? undefined)) {
        serializeItems.push(each!);
      }
      each = each!.nextItem;
    }

    if (!shouldSerializeItem(startItem)) {
      startOffset = 0;
    }

    if (!shouldSerializeItem(endItem)) {
      endOffset = serializeItems[serializeItems.length - 1]?.bodyString.length ?? 0;
    }

    if (options['startOffset'] == null) { options['startOffset'] = startOffset; }
    if (options['endOffset'] == null) { options['endOffset'] = endOffset; }
    options['flattenItemHiearchy'] = false;

    return this.serializeItems(serializeItems, options);
  }

  serializeItems(items?: Item[] | null, options?: SerializationOptions): string {
    if (options == null) { options = {}; }
    if (options.flattenItemHiearchy == null) { options.flattenItemHiearchy = true; }
    if (items && options.flattenItemHiearchy) {
      items = Item.flattenItemHiearchy(items, false);
    }
    if (items == null) { items = this.outline.root.descendants; }

    if (!options.collapsedItems) {
      const collapsedItems = [];
      for (const each of items) {
        if (this.isCollapsed(each)) {
          collapsedItems.push(each);
        }
      }
      options.collapsedItems = collapsedItems;
    }

    return ItemSerializer.serializeItems(items, options);
  }

  deserializeItems(serializedItems: string, options?: SerializationOptions): Item[] | null {
    if (options == null) { options = {}; }
    try {
      return ItemSerializer.deserializeItems(serializedItems, this.outline, options);
    } catch {
      return null;
    }
  }

  /*
  Section: Item Spans
  */

  createSpan(text?: string): ItemSpan {
    const item = this.outline.createItem(text);
    item.indent = this.hoistedItem.depth + 1;
    return this.createSpanForItem(item);
  }

  createSpanForItem(item: Item): ItemSpan {
    return new ItemSpan(item);
  }

  getItemSpanForItem(item: Item | null | undefined): ItemSpan | undefined {
    return this._itemsToItemSpansMap.get(item!);
  }

  insertSpans(spanIndex: number, itemSpans: ItemSpan[]): void {
    if (itemSpans.length === 0) {
      return;
    }

    const hoistedDepth = this.hoistedItem.depth;
    for (const each of itemSpans) {
      assert(each.item.depth > hoistedDepth, 'Span item depth must be greater then hoisted item depth');
      this._itemsToItemSpansMap.set(each.item, each);
      const parent = each.item.parent;
      if (parent) {
        this._invalidateItemCalculatedStyles!.add(parent); // because collapsed state
      }
    }

    if (!this.isUpdatingIndex) {
      let insertBefore: Item | null | undefined = (this.getSpan(spanIndex) as ItemSpan | undefined)?.item;
      if (!insertBefore) {
        // Inserting at end of buffer case
        const insertAfter = this.lastDisplayedItem;
        if (insertAfter) {
          insertBefore = insertAfter.nextBranch;
        } else {
          insertBefore = this.hoistedItem.nextSibling;
        }
      }

      const items = itemSpans.map(each => each.item);
      this.beginUpdatingOutline();
      this.outline.insertItemsBefore(items, insertBefore);
      this.endUpdatingOutline();
    }

    super.insertSpans(spanIndex, itemSpans);
  }

  removeSpans(spanIndex: number, removeCount: number): void {
    if (removeCount === 0) {
      return;
    }

    const lineSpans: ItemSpan[] = [];
    this.iterateLines(spanIndex, removeCount, each => {
      const itemSpan = each as ItemSpan;
      this._itemsToItemSpansMap.delete(itemSpan.item);
      const parent = itemSpan.item.parent;
      if (parent) {
        this._invalidateItemCalculatedStyles!.add(parent); // because collapsed state
      }
      lineSpans.push(itemSpan);
    });

    if (!this.isUpdatingIndex) {
      this.beginUpdatingOutline();
      this.outline.removeItems(lineSpans.map(each => each.item));
      this.endUpdatingOutline();
    }

    super.removeSpans(spanIndex, removeCount);
  }
}

export { ItemBuffer };
