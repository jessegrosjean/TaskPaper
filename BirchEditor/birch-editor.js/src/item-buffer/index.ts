// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS002: Fix invalid constructor
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS103: Rewrite code to no longer use __guard__, or convert again using --optional-chaining
 * DS104: Avoid inline assignments
 * DS205: Consider reworking code to avoid use of IIFEs
 * DS206: Consider reworking classes to avoid initClass
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
import { Outline } from 'birch-outline/src/outline';
import { Item } from 'birch-outline/src/item';
import { Mutation } from 'birch-outline/src/mutation';
import { ItemSerializer } from 'birch-outline/src/item-serializer';
import * as util from 'birch-outline/src/util';
import { CompositeDisposable } from 'event-kit';
import { LineBuffer } from '../line-buffer';
import { Selection } from '../selection';
import { ItemSpan } from './item-span';
import Birch from '../birch';
const {
  assert
} = util;

class ItemBuffer extends LineBuffer {
  static initClass() {
  
    /*
    Section: Buffer State
    */
  
    Object.defineProperty(this.prototype, 'hoistedItem', {
      get() { return this.bufferState.hoistedItem; },
      set(hoistedItem) { return this.bufferState = {hoistedItem}; }
    }
    );
  
    Object.defineProperty(this.prototype, 'focusedItem', {
      get() { return this.bufferState.focusedItem; },
      set(focusedItem) { return this.bufferState = {focusedItem}; }
    }
    );
  
    Object.defineProperty(this.prototype, 'itemPathFilter', {
      get() { return this.bufferState.itemPathFilter; },
      set(itemPathFilter) { return this.bufferState = {itemPathFilter}; }
    }
    );
  
    Object.defineProperty(this.prototype, 'bufferState', {
      get() { return this._bufferState; },
      set(bufferState) {
        const {
          outline
        } = this;
  
        const prevHoistedItem = this.hoistedItem;
        const prevFocusedItem = this.focusedItem;
        const prevItemPathFilter = this.itemPathFilter;
  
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
  
        assert(bufferState.hoistedItem.outline === this.outline);
        assert(bufferState.hoistedItem.isInOutline);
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
        this._itemsToItemSpansMap = new Map;
  
        this.updateIndex(() => {
          let each;
          this.removeSpans(0, this.getSpanCount());
  
          if (displayedItems) {
            this.insertSpans(0, ((() => {
              const result = [];
              for (each of Array.from(displayedItems)) {                 result.push(this.createSpanForItem(each));
              }
              return result;
            })()));
          } else {
            this.insertSpans(0, ((() => {
              const result1 = [];
              for (each of Array.from(this._buildBufferItemsList())) {                 result1.push(this.createSpanForItem(each));
              }
              return result1;
            })()));
          }
  
          if (this.emitter) {
            if (this.hoistedItem !== prevHoistedItem) {
              this.emitter.emit('did-change-hoisted-item', this.hoistedItem);
            }
            if (this.focusedItem !== prevFocusedItem) {
              this.emitter.emit('did-change-focused-item', this.focusedItem);
            }
            if (this.itemPathFilter !== prevItemPathFilter) {
              return this.emitter.emit('did-change-item-path-filter', this.itemPathFilter);
            }
          }
        });
  
        return (this.editor != null ? this.editor.invalidateRestorableState() : undefined);
      }
    }
    );
  
    Object.defineProperty(this.prototype, 'displayedItems', {
      get() {
        const items = [];
        this.iterateLines(0, this.getLineCount(), each => items.push(each.item));
        return items;
      }
    }
    );
  
    Object.defineProperty(this.prototype, 'firstDisplayedItem',
      {get() { return this.getNextDisplayedItem(this.hoistedItem); }});
  
    Object.defineProperty(this.prototype, 'lastDisplayedItem', {
      get() {
        const last = this.hoistedItem.lastBranchItem;
        if (this.isDisplayed(last)) {
          return last;
        } else {
          return this.getPreviousDisplayedItem(last);
        }
      }
    }
    );
  }

  constructor(outline, editor) {
    // Assignments moved after super(): ES6 forbids `this` before super,
    // and the LineBuffer/SpanBuffer constructors don't read these fields.
    super();
    this.outline = outline;
    this.editor = editor;
    this.isUpdatingIndex = 0;
    this.isUpdatingOutline = 0;
    this.ignoreItemsAddedToOutline = 0;

    this._bufferState = {};
    this._collapsedItems = new Set;
    this._itemsToExpansionStateCache = new Map;
    this._invalidateItemCalculatedStyles = null;

    this.subscriptions = new CompositeDisposable;
    this.subscriptions.add(this.outline.onDidBeginChanges(this._outlineDidBeginChanges.bind(this)));
    this.subscriptions.add(this.outline.onDidChange(this._outlineDidChange.bind(this)));
    this.subscriptions.add(this.outline.onDidEndChanges(this._outlineDidEndChanges.bind(this)));
    this.subscriptions.add(this.outline.onDidDestroy(() => this.destroy()));

    this.outline.retain();
  }

  destroy() {
    if (!this.destroyed) {
      this.subscriptions.dispose();
      super.destroy();
      return this.outline.release();
    }
  }

  /*
  Section: Changes
  */

  beginChanges(changeEvent) {
    if (!this.isUpdatingIndex && !this.isUpdatingOutline) {
      throw new Error('Must first call @beginUpdatingIndex or @beginUpdatingOutline before making changes to item buffer');
    }
    if (this.changing === 0) {
      this._invalidateItemCalculatedStyles = new Set;
    }
    return super.beginChanges(changeEvent);
  }

  endChanges() {
    if (!this.isUpdatingIndex && !this.isUpdatingOutline) {
      throw new Error('Must first call @beginUpdatingIndex or @beginUpdatingOutline before making changes to item buffer');
    }
    if (this.changing === 1) {
      this._invalidateItemCalculatedStyles.forEach(each => {
        this._itemsToExpansionStateCache.delete(each);
        return (this.editor != null ? this.editor.invalidateItem(each, null) : undefined);
      });
    }

    return super.endChanges();
  }

  beginUpdatingIndex() {
    if (this.isUpdatingOutline) {
      throw new Error('Can not update index at same time as outline');
    }
    this.isUpdatingIndex++;
    return this.beginChanges();
  }

  endUpdatingIndex() {
    this.endChanges();
    this.isUpdatingIndex--;
    if (this.isUpdatingIndex === 0) {
      return this._validateBufferState();
    }
  }

  updateIndex(callback) {
    this.beginUpdatingIndex();
    callback();
    return this.endUpdatingIndex();
  }

  beginUpdatingOutline() {
    if (this.isUpdatingIndex) {
      throw new Error('Can not update outline at same time as index');
    }
    this.isUpdatingOutline++;
    this.outline.beginChanges();
    return this.beginChanges();
  }

  endUpdatingOutline() {
    this.endChanges();
    if (!this.hoistedItem.isInOutline) {
      this.hoistedItem = this.outline.root;
    }
    this.outline.endChanges();
    this.isUpdatingOutline--;
    if (this.isUpdatingOutline === 0) {
      return this._validateBufferState();
    }
  }

  updateOutline(callback) {
    this.beginUpdatingOutline();
    callback();
    return this.endUpdatingOutline();
  }

  _validateBufferState() {
    let focusedItem;
    if (!this.hoistedItem.isInOutline) {
      this.hoistedItem = this.outline.root;
    }
    if (focusedItem = this.focusedItem) {
      if (this.focusedItem.parent !== this.hoistedItem) {
        this._bufferState.focusedItem = null;
        return this.emitter.emit('did-change-focused-item', this.focusedItem);
      }
    }
  }

  /*
  Section: Events
  */

  onWillProcessOutlineMutation(callback) {
    return this._getEmitter().on('will-process-outline-mutation', callback);
  }

  onDidProcessOutlineMutation(callback) {
    return this._getEmitter().on('did-process-outline-mutation', callback);
  }

  onDidChangeHoistedItem(callback) {
    return this._getEmitter().on('did-change-hoisted-item', callback);
  }

  onDidChangeFocusedItem(callback) {
    return this._getEmitter().on('did-change-focused-item', callback);
  }

  onDidChangeItemPathFilter(callback) {
    return this._getEmitter().on('did-change-item-path-filter', callback);
  }

  _buildBufferItemsList() {
    let each, localRoot;
    const itemsList = [];

    if (this.focusedItem) {
      localRoot = this.focusedItem;
      itemsList.push(this.focusedItem);
    } else {
      localRoot = this.hoistedItem;
    }

    if (this.itemPathFilter) {
      for (each of Array.from(this._buildMatchedItemsList(localRoot))) {
        itemsList.push(each);
      }
    } else {
      for (each of Array.from(this._buildExpandedItemsList(localRoot))) {
        itemsList.push(each);
      }
    }
    return itemsList;
  }

  _buildMatchedItemsList(item) {
    const matchedList = [];
    const matchedSet = new Set;
    const {
      outline
    } = item;
    for (var each of Array.from(outline.evaluateItemPath(this.itemPathFilter, item, {root: item}))) {
      if ((each !== item) && item.contains(each)) {
        var ancestor = each.parent;
        var ancestorInsertIndex = matchedList.length;
        while (ancestor !== item) {
          if (matchedSet.has(ancestor)) {
            break;
          } else {
            matchedList.splice(ancestorInsertIndex, 0, ancestor);
            matchedSet.add(ancestor);
          }
          ancestor = ancestor.parent;
        }
        matchedList.push(each);
        matchedSet.add(each);
      }
    }
    return matchedList;
  }

  _buildExpandedItemsList(item) {
    const expandedList = [];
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

  _outlineDidBeginChanges(mutation) {
    if (this.isUpdatingOutline) {
      return;
    }
    return this.beginUpdatingIndex();
  }

  _outlineDidChange(mutation) {
    if (this.isUpdatingOutline) {
      this._invalidateItemCalculatedStyles.add(mutation.target);
      return;
    }

    if (this.emitter != null) {
      this.emitter.emit('will-process-outline-mutation', mutation);
    }
    this.updateIndex(() => {
      let itemSpan;
      const {
        target
      } = mutation;
      switch (mutation.type) {
        case Mutation.BODY_CHANGED:
          if (itemSpan = this.getItemSpanForItem(target)) {
            const localLocation = mutation.insertedTextLocation;
            const insertedString = target.bodyString.substr(localLocation, mutation.insertedTextLength);
            const location = itemSpan.getLocation() + localLocation;
            this.replaceRange(location, mutation.replacedText.length, insertedString);
          }
          break;

        case Mutation.CHILDREN_CHANGED:
          if (mutation.removedItems.length) {
            this._outlineDidRemoveItems(target, mutation.getFlattendedRemovedItems());
          }
          if (mutation.addedItems.length) {
            this._outlineDidAddItems(target, mutation.addedItems);
          }
          break;
      }
      return this._invalidateItemCalculatedStyles.add(mutation.target);
    });
    return (this.emitter != null ? this.emitter.emit('did-process-outline-mutation', mutation) : undefined);
  }

  _outlineDidRemoveItems(target, removedDescendants) {
    let removeStartIndex = undefined;
    let removeCount = 0;

    const removeRangeIfDefined = () => {
      this.removeLines(removeStartIndex, removeCount);
      removeStartIndex = undefined;
      return removeCount = 0;
    };

    for (var each of Array.from(removedDescendants)) {
      var itemSpan;
      if (itemSpan = this.getItemSpanForItem(each)) {
        if (removeStartIndex == null) { removeStartIndex = itemSpan.getSpanIndex(); }
        removeCount++;
      } else if (removeStartIndex) {
        removeRangeIfDefined();
      }
    }
    return removeRangeIfDefined();
  }

  _outlineDidAddItems(target, addedChildren) {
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

    const addedItemSpans = [];
    for (var each of Array.from(addedChildren)) {
      addedItemSpans.push(this.createSpanForItem(each));
      if (this.isExpanded(each)) {
        for (each of Array.from(this._buildExpandedItemsList(each))) {
          addedItemSpans.push(this.createSpanForItem(each));
        }
      }
    }

    if (addedItemSpans.length) {
      let insertBeforeLine, insertIndex;
      let insertBeforeItem = addedItemSpans[addedItemSpans.length - 1].item.nextItem;
      while (insertBeforeItem && !(insertBeforeLine = this.getItemSpanForItem(insertBeforeItem))) {
        insertBeforeItem = insertBeforeItem.nextItem;
      }
      if (insertBeforeLine) {
        insertIndex = insertBeforeLine.getSpanIndex();
      } else {
        let insertAfterLine;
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
      return this.insertSpans(insertIndex, addedItemSpans);
    }
  }

  _outlineDidEndChanges(mutation) {
    if (this.isUpdatingOutline) {
      return;
    }
    return this.endUpdatingIndex();
  }

  /*
  Section: Buffer Expansion State
  */

  isExpanded(item) {
    return this.getItemExpandedState(item) === 'expanded';
  }

  isFiltered(item) {
    return this.getItemExpandedState(item) === 'filtered';
  }

  isCollapsed(item) {
    return this.getItemExpandedState(item) === 'collapsed';
  }

  isExplicitlyCollapsed(item) {
    return this._collapsedItems.has(item);
  }

  getItemExpandedState(item) {
    let state;
    if (!item) { return; }
    if (state = this._itemsToExpansionStateCache.get(item)) {
      state;
    } else if (item != null ? item.hasChildren : undefined) {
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

    this._itemsToExpansionStateCache.set(item, state);

    return state;
  }

  setExpandedState(items, state, completely) {
    if (completely == null) { completely = false; }
    this.updateIndex(() => {
      let each;
      const parents = ((() => {
        const result = [];
        for (each of Array.from(items)) {           if (each.hasChildren) {
            result.push(each);
          }
        }
        return result;
      })());
      parents.sort((a, b) => a.depth < b.depth);

      for (each of Array.from(parents)) {
        var branchDisplayState = this.getItemExpandedState(each);
        if ((branchDisplayState === 'filtered') || (state && (branchDisplayState === 'collapsed')) || (!state && (branchDisplayState === 'expanded'))) {
          this._invalidateItemCalculatedStyles.add(each);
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
        return (() => {
          const result1 = [];
          for (each of Array.from(items)) {
            if (!each.hasChildren) {
              result1.push(this._collapsedItems.delete(each));
            } else {
              result1.push(undefined);
            }
          }
          return result1;
        })();
      }
    });

    return (this.editor != null ? this.editor.invalidateRestorableState() : undefined);
  }

  _insertNeededDescendantLines(item) {
    let itemSpan;
    this._removeDescendantLines(item);
    if (itemSpan = this.getItemSpanForItem(item)) {
      return this.insertLines(itemSpan.getSpanIndex() + 1, (Array.from(this._buildExpandedItemsList(item)).map((each) => this.createSpanForItem(each))));
    }
  }

  _removeDescendantLines(item) {
    let itemSpan;
    if (itemSpan = this.getItemSpanForItem(item)) {
      const startIndex = itemSpan.getSpanIndex() + 1;
      let endIndex = startIndex;
      let each = item.firstChild;
      const end = item.nextBranch;
      while (each !== end) {
        if (this.isDisplayed(each)) {
          endIndex++;
        }
        each = each.nextItem;
      }
      return this.removeLines(startIndex, endIndex - startIndex);
    }
  }

  /*
  Section: Buffer Display State
  */

  isDisplayed(item) {
    return !!this.getItemSpanForItem(item);
  }

  forceDisplayed(items, showAncestors) {
    if (showAncestors == null) { showAncestors = false; }
    if (!Array.isArray(items)) {
      items = [items];
    }

    return this.updateIndex(() => {
      return (() => {
        const result = [];
        for (var item of Array.from(items)) {
          assert(item.isInOutline, 'force displayed item must be in outline.');
          assert(this.hoistedItem.contains(item), 'force displayed item must descend from hoisted item.');

          var eachAncestor = item;
          result.push((() => {
            const result1 = [];
            while ((eachAncestor !== this.hoistedItem) && !this.isDisplayed(eachAncestor)) {
              var each = eachAncestor.previousItem;
              while (each && (each !== this.hoistedItem)) {
                var eachItemSpan;
                if (eachItemSpan = this.getItemSpanForItem(each)) {
                  this.insertLines(eachItemSpan.getSpanIndex() + 1, [this.createSpanForItem(eachAncestor)]);
                  break;
                }
                each = each.previousItem;
              }
              if (!each || (each === this.hoistedItem)) {
                this.insertLines(0, [this.createSpanForItem(eachAncestor)]);
              }

              if (showAncestors) {
                result1.push(eachAncestor = eachAncestor.parent);
              } else {
                result1.push(eachAncestor = this.hoistedItem);
              }
            }
            return result1;
          })());
        }
        return result;
      })();
    }); // end loop
  }

  forceHidden(items, hideDescendants) {
    if (hideDescendants == null) { hideDescendants = false; }
    if (!Array.isArray(items)) {
      items = [items];
    }

    return this.updateIndex(() => {
      return (() => {
        const result = [];
        for (var each of Array.from(items)) {
          var eachItemSpan;
          if (eachItemSpan = this.getItemSpanForItem(each)) {
            result.push(this.removeLines(eachItemSpan.getSpanIndex(), 1));
          } else {
            result.push(undefined);
          }
        }
        return result;
      })();
    });
  }

  getDisplayedAncestor(item) {
    if (!item) { return null; }
    let ancestor = item.parent;
    while (ancestor) {
      if (this.isDisplayed(ancestor)) {
        return ancestor;
      }
      ancestor = ancestor.parent;
    }
  }

  getDisplayedSelfOrAncestor(item) {
    if (!item) { return null; }
    if (this.isDisplayed(item)) {
      return item;
    }
    return this.getDisplayedAncestor(item);
  }

  getPreviousDisplayedSibling(item) {
    if (!item) { return null; }
    item = item.previousSibling;
    while (item) {
      if (this.isDisplayed(item)) {
        return item;
      }
      item = item.previousSibling;
    }
  }

  getNextDisplayedSibling(item) {
    if (!item) { return null; }
    item = item.nextSibling;
    while (item) {
      if (this.isDisplayed(item)) {
        return item;
      }
      item = item.nextSibling;
    }
  }

  getNextDisplayedItem(item) {
    if (!item) { return null; }
    item = item.nextItem;
    while (item) {
      if (this.isDisplayed(item)) {
        return item;
      }
      item = item.nextItem;
    }
  }

  getPreviousDisplayedItem(item) {
    if (!item) { return null; }
    item = item.previousItem;
    while (item) {
      if (this.isDisplayed(item)) {
        return item;
      }
      item = item.previousItem;
    }
  }

  getFirstDisplayedDescendant(item) {
    if (!item) { return null; }
    const end = item.nextBranch;
    let each = item.nextItem;
    while (each !== end) {
      if (this.isDisplayed(each)) {
        return each;
      }
      each = each.nextItem;
    }
  }

  getLastDisplayedDescendant(item) {
    if (!item) { return null; }
    let each = item.lastBranchItem;
    while (each !== item) {
      if (this.isDisplayed(each)) {
        return each;
      }
      each = each.previousItem;
    }
  }

  getFirstDisplayedDescendantOrSelf(item) {
    let left;
    return (left = this.getFirstDisplayedDescendant(item)) != null ? left : item;
  }

  getLastDisplayedDescendantOrSelf(item) {
    let left;
    return (left = this.getLastDisplayedDescendant(item)) != null ? left : item;
  }

  getDisplayedBodyCharacterRange(item) {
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

  getDisplayedBranchCharacterRange(item) {
    if (typeof item === 'string') {
      item = this.outline.getItemForID(item);
    }

    const startItemSpan = this.getItemSpanForItem(item);
    if (startItemSpan) {
      const endItemSpan = this.getItemSpanForItem(this.getLastDisplayedDescendantOrSelf(item));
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

  getItemOffsetForLocation(location) {
    let item;
    const length = this.getLength();
    if (location === -1) {
      location = length;
    }
    location = Math.min(Math.max(location, 0), length);
    const spanInfo = this.getSpanInfoAtLocation(location, true);
    if (location === length) {
      if (item = spanInfo != null ? spanInfo.span.item : undefined) {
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
      item: (spanInfo != null ? spanInfo.span.item : undefined),
      offset: (spanInfo != null ? spanInfo.location : undefined)
    };
  }

  getLocationForItemOffset(item, offset) {
    let visibleItem = item;
    while (visibleItem && !this.isDisplayed(visibleItem)) {
      visibleItem = visibleItem.previousItem;
    }
    if (visibleItem !== item) {
      offset = (visibleItem != null ? visibleItem.bodyString.length : undefined) + 1;
      if (!visibleItem) {
        return 0;
      }
    }
    return this.getItemSpanForItem(visibleItem).getLocation() + offset;
  }

  replaceRange(location, length, string, lineSpans) {
    let each;
    if ((location < 0) || ((location + length) > this.getLength())) {
      throw new Error(`Invalide text range: ${location}-${location + length}`);
    }

    if (lineSpans) {
      for (each of Array.from(lineSpans)) {
        assert(!each.isInOutline, 'Inserted items must be deteched first');
      }
    }

    return this.groupChanges(null, () => {
      const selection = this.editor != null ? this.editor.selection : undefined;

      if ((length > 0) && selection && (selection.location === location) && (selection.length === length)) {
        const start = this.getItemOffsetForLocation(location);
        const startItem = start != null ? start.item : undefined;
        const end = this.getItemOffsetForLocation(location + length);
        let endItem = end != null ? end.item : undefined;

        // If end item isn't visible then selection reaches end of buffer but
        // there are trailing items with visible ancestors. They should be
        // replaced in this case.
        if (!this.isDisplayed(endItem)) {
          assert((location + length) === this.getLength(), 'can only happen at end of buffer');
          endItem = this.hoistedItem.nextBranch;
        }

        const previouslySelectedItems = new Set();
        const hiddenItems = [];
        each = startItem;
        while (each !== endItem) {
          if (this.isDisplayed(each)) {
            previouslySelectedItems.add(each);
          } else if (Selection.isSelectable(this, each, previouslySelectedItems)) {
            previouslySelectedItems.add(each);
            hiddenItems.push(each);
          }
          each = each.nextItem;
        }
        this.outline.removeItems(hiddenItems);
      }

      return ItemBuffer.prototype.__proto__.replaceRange.call(this, location, length, string, lineSpans);
    });
  }

  /*
  Character attributes
  */

  getAttributedString(spanIndex, count) {
    const runSpans = [];
    for (var each of Array.from(this.getSpans(spanIndex, count))) {
      var spanString = each.getString();

      var {
        item
      } = each;
      var itemAttributes = {
        id: item.id,
        parentID: item.parent.id,
        attributes: item.attributes
      };

      var body = item.bodyHighlightedAttributedString;
      var bodyRunBuffer = body.runBuffer;
      if (bodyRunBuffer) {
        body.runBuffer.iterateRuns(0, body.runBuffer.getRunCount(), function(run) {
          const attributes = Object.assign({}, run.attributes);
          attributes.item = itemAttributes;
          return runSpans.push({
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

  getAttributesAtIndex(location, effectiveRange, longestEffectiveRange) {
    const start = this.getSpanInfoAtLocation(location, true);
    const attributes = start.span.item.getBodyAttributesAtIndex(start.location, effectiveRange, longestEffectiveRange);
    if (effectiveRange) {
      effectiveRange.location += start.spanLocation;
    }
    if (longestEffectiveRange) {
      longestEffectiveRange.location += start.spanLocation;
    }
    return attributes;
  }

  getBodyAttributeAtIndex(attribute, location, effectiveRange, longestEffectiveRange) {
    const start = this.getSpanInfoAtLocation(location, true);
    attribute = start.span.item.getBodyAttributesAtIndex(attribute, start.location, effectiveRange, longestEffectiveRange);
    if (effectiveRange) {
      effectiveRange.location += start.spanLocation;
    }
    if (longestEffectiveRange) {
      longestEffectiveRange.location += start.spanLocation;
    }
    return attribute;
  }

  setAttributesInRange(attributes, location, length) {}

  addAttributeInRange(attribute, value, location, length) {}

  addAttributesInRange(attributes, location, length) {}

  removeAttributeInRange(attribute, location, length) {}

  /*
  Section: Serialization
  */

  serializeRange(location, length, options) {
    if (options == null) { options = {}; }
    const startItemOffset = this.getItemOffsetForLocation(location);
    const endItemOffset = this.getItemOffsetForLocation(location + length);
    const startItem = startItemOffset.item;
    let startOffset = startItemOffset.offset;
    const endItem = endItemOffset.item;
    let endOffset = endItemOffset.offset;
    const previouslySelectedItems = new Set();
    const serializeItems = [];

    const shouldSerializeItem = item => {
      if (options.onlyDisplayed) {
        return this.isDisplayed(item);
      } else {
        if (Selection.isSelectable(this, item, previouslySelectedItems)) {
          previouslySelectedItems.add(item);
          return true;
        } else {
          return false;
        }
      }
    };

    let each = startItem;
    const stopItem = endItem.nextItem;
    while (each !== stopItem) {
      if (shouldSerializeItem(each)) {
        serializeItems.push(each);
      }
      each = each.nextItem;
    }

    if (!shouldSerializeItem(startItem)) {
      startOffset = 0;
    }

    if (!shouldSerializeItem(endItem)) {
      let left;
      endOffset = (left = __guard__(serializeItems[serializeItems.length - 1], x => x.bodyString.length)) != null ? left : 0;
    }

    if (options['startOffset'] == null) { options['startOffset'] = startOffset; }
    if (options['endOffset'] == null) { options['endOffset'] = endOffset; }
    options['flattenItemHiearchy'] = false;

    return this.serializeItems(serializeItems, options);
  }

  serializeItems(items, options) {
    if (options == null) { options = {}; }
    if (options.flattenItemHiearchy == null) { options.flattenItemHiearchy = true; }
    if (items && options.flattenItemHiearchy) {
      items = Item.flattenItemHiearchy(items, false);
    }
    if (items == null) { items = this.outline.root.descendants; }

    if (!options.collapsedItems) {
      const collapsedItems = [];
      for (var each of Array.from(items)) {
        if (this.isCollapsed(each)) {
          collapsedItems.push(each);
        }
      }
      options.collapsedItems = collapsedItems;
    }

    return ItemSerializer.serializeItems(items, options);
  }

  deserializeItems(serializedItems, options) {
    if (options == null) { options = {}; }
    try {
      return ItemSerializer.deserializeItems(serializedItems, this.outline, options);
    } catch (e) {
      return null;
    }
  }

  /*
  Section: Item Spans
  */

  createSpan(text) {
    const item = this.outline.createItem(text);
    item.indent = this.hoistedItem.depth + 1;
    return this.createSpanForItem(item);
  }

  createSpanForItem(item) {
    return new ItemSpan(item);
  }

  getItemSpanForItem(item) {
    return this._itemsToItemSpansMap.get(item);
  }

  insertSpans(spanIndex, itemSpans) {
    let each;
    if (itemSpans.length === 0) {
      return;
    }

    const hoistedDepth = this.hoistedItem.depth;
    for (each of Array.from(itemSpans)) {
      var parent;
      assert(each.item.depth > hoistedDepth, 'Span item depth must be greater then hoisted item depth');
      this._itemsToItemSpansMap.set(each.item, each);
      if (parent = each.item.parent) {
        this._invalidateItemCalculatedStyles.add(parent); // because collapsed state
      }
    }

    if (!this.isUpdatingIndex) {
      let insertBefore;
      if (!(insertBefore = __guard__(this.getSpan(spanIndex), x => x.item))) {
        // Inserting at end of buffer case
        let insertAfter;
        if ((insertAfter = this.lastDisplayedItem)) {
          insertBefore = insertAfter.nextBranch;
        } else {
          insertBefore = this.hoistedItem.nextSibling;
        }
      }

      const items = ((() => {
        const result = [];
        for (each of Array.from(itemSpans)) {           result.push(each.item);
        }
        return result;
      })());
      this.beginUpdatingOutline();
      this.outline.insertItemsBefore(items, insertBefore);
      this.endUpdatingOutline();
    }

    return super.insertSpans(spanIndex, itemSpans);
  }

  removeSpans(spanIndex, removeCount) {
    let each;
    if (removeCount === 0) {
      return;
    }

    const lineSpans = [];
    this.iterateLines(spanIndex, removeCount, each => {
      let parent;
      this._itemsToItemSpansMap.delete(each.item);
      if (parent = each.item.parent) {
        this._invalidateItemCalculatedStyles.add(parent); // because collapsed state
      }
      return lineSpans.push(each);
    });

    if (!this.isUpdatingIndex) {
      this.beginUpdatingOutline();
      this.outline.removeItems(((() => {
        const result = [];
        for (each of Array.from(lineSpans)) {           result.push(each.item);
        }
        return result;
      })()));
      this.endUpdatingOutline();
    }

    return super.removeSpans(spanIndex, removeCount);
  }
}
ItemBuffer.initClass();

export { ItemBuffer };

function __guard__(value, transform) {
  return (typeof value !== 'undefined' && value !== null) ? transform(value) : undefined;
}