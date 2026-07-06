// @ts-nocheck
/*
 * decaffeinate suggestions:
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
import { AttributedString } from 'birch-outline/src/attributed-string';
import { Mutation } from 'birch-outline/src/mutation';
import { ItemSerializer } from 'birch-outline/src/item-serializer';
import { ItemPath } from 'birch-outline/src/item-path';
import { DateTime } from 'birch-outline/src/date-time';
import shortid from 'birch-outline/src/shortid';
import * as util from 'birch-outline/src/util';
import { Emitter, CompositeDisposable, Disposable } from 'event-kit';
import { OutlineEditorNative } from './outline-editor-native';
import { StyleSheet } from './style-sheet';
import { ItemBuffer } from './item-buffer';
import stringHash from 'string-hash';
import flatten from 'reduce-flatten';
import { Selection } from './selection';
import _ from 'underscore-plus';
import moment from 'moment';
import Birch from './birch';
import './outline-editor-commands';
const {
  assert
} = util;

// Public: Maps an {Outline} into an editable text buffer.
//
// The outline editor maintains the hoisted item, folded items, filter path,
// and selected items. It uses this state to determine which items are
// displayed and selected in the text buffer.
class OutlineEditor {
  static initClass() {
  
    /*
    Section: Finding Outline Editors
    */
  
    this.outlineEditors = [];
  
    /*
    Section: Outline
    */
  
    // Public: {Outline} that is edited.
    this.prototype.outline = null;
    Object.defineProperty(this.prototype, 'outline',
      {get() { return this.itemBuffer.outline; }});
  
    // Public: Root of all items displayed in the text buffer.
    this.prototype.hoistedItem = null;
    Object.defineProperty(this.prototype, 'hoistedItem', {
      get() { return this.itemBuffer.hoistedItem; },
      set(item) { return this.editorState = {hoistedItem: item}; }
    }
    );
  
    // Public: Focused item in the text buffer. Similar to {::hoistedItem}, but
    // the hoisted item is never displayed in the text buffer, while
    // {::focusedItem} is displayed (and temporarily expanded) to show any
    // children.
    this.prototype.focusedItem = null;
    Object.defineProperty(this.prototype, 'focusedItem', {
      get() { return this.itemBuffer.focusedItem; },
      set(item) { return this.editorState = {focusedItem: item}; }
    }
    );
  
    // Public: Item path formatted {String}. When set only matching items display in the text buffer.
    this.prototype.itemPathFilter = null;
    Object.defineProperty(this.prototype, 'itemPathFilter', {
      get() { return this.itemBuffer.itemPathFilter; },
      set(itemPathFilter) { return this.editorState = {itemPathFilter}; }
    }
    );
  
    Object.defineProperty(this.prototype, 'editorState', {
      get() { return this.itemBuffer.bufferState; },
      set(editorState) {
        if (this.itemPathFilter) {
          this.editorStyleElement.attributes['searching'] = null;
        } else {
          this.editorStyleElement.attributes['searching'] = 'true';
        }
        this.maintainScrollPoint(() => {
          return this.itemBuffer.bufferState = editorState;
        });
        this.moveSelectionToRange(0, 0);
        return this.scrollRangeToVisible();
      }
    }
    );
  
    // Public: {Array} of visible {Item}s in editor (readonly).
    this.prototype.displayedItems = null;
    Object.defineProperty(this.prototype, 'displayedItems',
      {get() { return this.itemBuffer.displayedItems; }});
  
    // Public: First displayed {Item} in editor (readonly).
    this.prototype.firstDisplayedItem = null;
    Object.defineProperty(this.prototype, 'firstDisplayedItem',
      {get() { return this.itemBuffer.firstDisplayedItem; }});
  
    // Public: Last displayed {Item} in editor (readonly).
    this.prototype.lastDisplayedItem = null;
    Object.defineProperty(this.prototype, 'lastDisplayedItem',
      {get() { return this.itemBuffer.lastDisplayedItem; }});
  
    this.prototype.numberOfDisplayedItems = null;
    Object.defineProperty(this.prototype, 'numberOfDisplayedItems',
      {get() { return this.itemBuffer.getLineCount(); }});
  
    this.prototype.heightOfDisplayedItems = null;
    Object.defineProperty(this.prototype, 'heightOfDisplayedItems',
      {get() { return this.itemBuffer.getHeight(); }});
  
    Object.defineProperty(this.prototype, 'mouseOverItem', {
      get() {
        return this._mouseOverItem;
      },
      set(newItem) {
        const oldItem = this._mouseOverItem;
  
        if (newItem === oldItem) {
          return;
        } else {
          this._mouseOverItem = newItem;
        }
  
        if (this.nativeEditor != null) {
          this.nativeEditor.beginEditing();
        }
        if (oldItem) {
          this.invalidateItem(oldItem);
        }
        if (newItem) {
          this.invalidateItem(newItem);
        }
        return (this.nativeEditor != null ? this.nativeEditor.endEditing() : undefined);
      }
    }
    );
  
    Object.defineProperty(this.prototype, 'mouseOverItemHandle', {
      get() {
        return this._mouseOverItemHandle;
      },
      set(newItem) {
        const oldItem = this._mouseOverItemHandle;
  
        if (newItem === oldItem) {
          return;
        } else {
          this._mouseOverItemHandle = newItem;
        }
  
        if (this.nativeEditor != null) {
          this.nativeEditor.beginEditing();
        }
        if (oldItem) {
          this.invalidateItem(oldItem);
        }
        if (newItem) {
          this.invalidateItem(newItem);
        }
        return (this.nativeEditor != null ? this.nativeEditor.endEditing() : undefined);
      }
    }
    );
  
    this.prototype.styleSheet = null;
    Object.defineProperty(this.prototype, 'styleSheet', {
      get() { return this._styleSheet; },
      set(newStyleSheet) {
        if (this._styleSheet !== newStyleSheet) {
          this._styleSheet = newStyleSheet != null ? newStyleSheet : new StyleSheet;
          this.styleSheetComputedStyleCache = {};
          if (this.editorStyleElement != null) {
            this.editorStyleElement.computedStyle = null;
          }
          if (this.editorStyleElement != null) {
            this.editorStyleElement.computedStyleKeyPath = null;
          }
          if (this.itemStyleElement != null) {
            this.itemStyleElement.computedStyle = null;
          }
          if (this.itemStyleElement != null) {
            this.itemStyleElement.computedStyleKeyPath = null;
          }
          if (this.runStyleElement != null) {
            this.runStyleElement.computedStyle = null;
          }
          if (this.runStyleElement != null) {
            this.runStyleElement.computedStyleKeyPath = null;
          }
          if (this.nativeEditor != null) {
            this.nativeEditor.beginEditing();
          }
          this.invalidateRange({location: 0, length: this.textLength});
          return (this.nativeEditor != null ? this.nativeEditor.endEditing() : undefined);
        }
      }
    }
    );
  
    /*
    Section: Text Buffer
    */
  
    // Public: Read-only text buffer {Number} length.
    this.prototype.textLength = null;
    Object.defineProperty(this.prototype, 'textLength',
      {get() { let left;
      return (left = (this.itemBuffer != null ? this.itemBuffer.getLength() : undefined)) != null ? left : 0; }});
  
    /*
    Section: Selection
    */
  
    // Public: Read-only {Selection} snapshot.
    this.prototype.selection = null;
    Object.defineProperty(this.prototype, 'selection', {
      get() {
        let endItemOffset;
        const nsRange = this.nativeEditor.selectedRange;
        const start = nsRange.location;
        const end = nsRange.location + nsRange.length;
        const startItemOffset = this.getItemOffsetForLocation(start);
        if (start === end) {
          endItemOffset = startItemOffset;
        } else {
          endItemOffset = this.getItemOffsetForLocation(end);
        }
        return new Selection(this, start, end, startItemOffset.item, startItemOffset.offset, endItemOffset.item, endItemOffset.offset);
      }
    }
    );
      //atom.views.getView(@).focus()
  
    /*
    Section: Scrolling
    */
  
    // Public: Scroll point {Object} with keys:
    //
    // - `x` {Number} x posisition.
    // - `y` {Number} y posisition.
    Object.defineProperty(this.prototype, 'scrollPoint', {
      get() {
        return this.nativeEditor.scrollPoint;
      },
      set(scrollPoint) {
        if (!this.maintainScrollPointCount) {
          return this.nativeEditor.scrollPoint = scrollPoint;
        }
      }
    }
    );
  
    /*
    Section: Formatting
    */
  
    Object.defineProperty(this.prototype, 'typingAttributes', {
      get() {
        if (!this._typingAttributes) {
          const {
            selection
          } = this;
          const {
            startItem
          } = selection;
          let formattingOffset = selection.startOffset;
          if (!selection.isCollapsed) {
            formattingOffset += 1;
          }
          if (formattingOffset > 0) {
            this._typingAttributes = startItem.getBodyAttributesAtIndex(formattingOffset - 1);
          } else {
            this._typingAttributes = startItem.getBodyAttributesAtIndex(formattingOffset);
          }
        }
        return this._typingAttributes;
      },
      set(typingAttributes) {
        if (typingAttributes != null) {
          return this._typingAttributes = Object.assign({}, typingAttributes);
        } else {
          return this._typingAttributes = null;
        }
      }
    }
    );
  
    this.prototype.getSerializedItemsInRange = OutlineEditor.prototype.serializeRange;
  
    Object.defineProperty(this.prototype, 'restorableState', {
      get() {
        const collapsedItems = [];
        let each = this.outline.root.firstChild;
        while (each) {
          if (this.isExplicitlyCollapsed(each)) {
            collapsedItems.push(each);
          }
          each = each.nextItem;
        }
  
        return {
          hoistedItem: this.hoistedItem,
          focusedItem: this.focusedItem,
          itemPathFilter: this.itemPathFilter,
          collapsedItems,
          displayedItems: this.displayedItems
        };
      },
  
      set(state) {
        return this.maintainScrollPoint(() => {
          if (state.collapsedItems) {
            this.itemBuffer.updateIndex(() => {
              return this.setCollapsed(state.collapsedItems);
            });
          }
          return this.editorState = {
            hoistedItem: state.hoistedItem != null ? state.hoistedItem : this.outline.root,
            focusedItem: state.focusedItem,
            itemPathFilter: state.itemPathFilter != null ? state.itemPathFilter : '',
            displayedItems: state.displayedItems
          };
        });
      }
    }
    );
  
    Object.defineProperty(this.prototype, 'serializedRestorableState', {
      get() {
        const collapsedItemIDs = [];
        let each = this.outline.root.firstChild;
        while (each) {
          if (this.isExplicitlyCollapsed(each)) {
            collapsedItemIDs.push(each.branchContentID);
          }
          each = each.nextItem;
        }
  
        const state = {
          hoistedID: this.hoistedItem.branchContentID,
          focusedID: (this.focusedItem != null ? this.focusedItem.branchContentID : undefined),
          collapsedItemIDs,
          itemPathFilter: this.itemPathFilter
        };
  
        return JSON.stringify(state);
      },
  
      set(jsonState) {
        let state;
        if (this._reloadingSerializedRestorableState) {
          return;
        }
  
        if (state = JSON.parse(jsonState)) {
          let collapsedItemIDs;
          const {
            outline
          } = this;
  
          const collapsedItems = [];
          if (collapsedItemIDs = state.collapsedItemIDs) {
            for (var eachID of Array.from(collapsedItemIDs)) {
              var eachItem;
              if (eachItem = outline.getItemForBranchContentID(eachID)) {
                collapsedItems.push(eachItem);
              }
            }
          }
  
          return this.restorableState = {
            hoistedItem: outline.getItemForBranchContentID(state.hoistedID),
            focusedItem: outline.getItemForBranchContentID(state.focusedID),
            collapsedItems,
            itemPathFilter: state.itemPathFilter
          };
        }
      }
    }
    );
  }

  /*
  Section: Construction
  */

  constructor(outline, styleSheet, nativeEditor) {
    if (styleSheet == null) { styleSheet = new StyleSheet(); }
    this.styleSheet = styleSheet;
    this.nativeEditor = nativeEditor;
    this.id = shortid();
    this.emitter = new Emitter;
    this.isUpdatingNativeBuffer = 0;
    this.isUpdatingItemBuffer = 0;
    this.subscriptions = new CompositeDisposable;
    this.itemBuffer = new ItemBuffer(outline, this);
    if (this.nativeEditor == null) { this.nativeEditor = new OutlineEditorNative(this); }
    this.styleSheetComputedStyleCache = {};
    this.maintainScrollPointCount = 0;

    this.subscriptions.add(this.itemBuffer.onDidBeginChanges(() => {
      return this.nativeEditor.beginEditing();
    })
    );

    this.subscriptions.add(this.itemBuffer.onDidChange(e => {
      if (!this.isUpdatingItemBuffer) {
        this.isUpdatingNativeBuffer++;
        const nsrange = {location: e.location, length: e.replacedLength};
        this.nativeEditor.replaceCharactersInRangeWithString(nsrange, e.insertedString);
        return this.isUpdatingNativeBuffer--;
      }
    })
    );

    this.subscriptions.add(this.itemBuffer.onDidEndChanges(() => {
      return this.nativeEditor.endEditing();
    })
    );

    this.subscriptions.add(this.outline.onWillReload(this._outlineWillReload.bind(this)));
    this.subscriptions.add(this.outline.onDidReload(this._outlineDidReload.bind(this)));

    this.subscriptions.add(this.itemBuffer.onDidDestroy(() => {
      return this.destroy();
    })
    );

    const {
      undoManager
    } = this.outline;

    this.subscriptions.add(undoManager.onDidOpenUndoGroup(() => {
      if (!undoManager.isUndoing && !undoManager.isRedoing) {
        return undoManager.setUndoGroupMetadata(`${this.id}undoSelection`, this.selection);
      }
    })
    );

    this.subscriptions.add(undoManager.onWillUndo(undoGroupMetadata => {
      undoManager.setUndoGroupMetadata(`${this.id}redoSelection`, this.selection);
      return this._beginMaintainScrollPoint();
    })
    );

    this.subscriptions.add(undoManager.onDidUndo(undoGroupMetadata => {
      this.forceSelectionDisplayed(undoGroupMetadata != null ? undoGroupMetadata[`${this.id}undoSelection`] : undefined);
      this._endMaintainScrollPoint();
      return this.scrollRangeToVisible();
    })
    );

    this.subscriptions.add(undoManager.onDidOpenUndoGroup(() => {
      if (!undoManager.isUndoing && !undoManager.isRedoing) {
        return undoManager.setUndoGroupMetadata(`${this.id}undoSelection`, this.selection);
      }
    })
    );

    this.subscriptions.add(undoManager.onWillRedo(undoGroupMetadata => {
      return this._beginMaintainScrollPoint();
    })
    );

    this.subscriptions.add(undoManager.onDidRedo(undoGroupMetadata => {
      this.forceSelectionDisplayed(undoGroupMetadata != null ? undoGroupMetadata[`${this.id}redoSelection`] : undefined);
      this._endMaintainScrollPoint();
      return this.scrollRangeToVisible();
    })
    );

    this.editorStyleElement = {
      parentNode: null,
      computedStyleKeyPath: null,
      tagName: 'editor',
      attributes: {}
    };

    this.itemStyleElement = {
      parentNode: this.editorStyleElement,
      computedStyleKeyPath: null,
      tagName: 'item',
      attributes: {},
      item: null
    };

    this.runStyleElement = {
      parentNode: this.itemStyleElement,
      computedStyleKeyPath: null,
      tagName: 'run',
      attributes: {}
    };

    this.hoistedItem = this.outline.root;
  }

  destroy() {
    if (!this.destroyed) {
      this.itemBuffer.destroy();
      this.subscriptions.dispose();
      this.emitter.emit('did-destroy');
      return this.destroyed = true;
    }
  }

  // Public: Retrieves all open {OutlineEditor}s.
  //
  // Returns an {Array} of {OutlineEditor}s.
  static getOutlineEditors() {
    return this.outlineEditors.slice();
  }

  // API backward, compatibility, replaced by getOutlineEditorsForOutline
  static getOutlineEditorForOutline(outline) {
    const outlineEditors = [];
    for (var each of Array.from(this.outlineEditors)) {
      if (each.outline === outline) {
        outlineEditors.push(each);
      }
    }
    return outlineEditors;
  }

  // Public: Return {Array} of all {OutlineEditor}s associated with the given
  // {Outline}.
  //
  // - `outline` Edited {Outline}.
  static getOutlineEditorsForOutline(outline) {
    const outlineEditors = [];
    for (var each of Array.from(this.outlineEditors)) {
      if (each.outline === outline) {
        outlineEditors.push(each);
      }
    }
    return outlineEditors;
  }

  static addOutlineEditor(outlineEditor, options) {
    if (options == null) { options = {}; }
    return this.addOutlineEditorAtIndex(outlineEditor, this.outlineEditors.length, options);
  }

  static addOutlineEditorAtIndex(outlineEditor, index, options) {
    if (options == null) { options = {}; }
    this.outlineEditors.splice(index, 0, outlineEditor);
    outlineEditor.onDidDestroy(() => {
      return this.removeOutlineEditor(outlineEditor);
    });
    return outlineEditor;
  }

  static removeOutlineEditor(outlineEditor) {
    const index = this.outlineEditors.indexOf(outlineEditor);
    if (index !== -1) { return this.removeOutlineEditorAtIndex(index); }
  }

  static removeOutlineEditorAtIndex(index, options) {
    if (options == null) { options = {}; }
    const [outlineEditor] = Array.from(this.outlineEditors.splice(index, 1));
    return (outlineEditor != null ? outlineEditor.destroy() : undefined);
  }

  /*
  Section: Events
  */

  onDidChangeSelection(callback) {
    return this.emitter.on('did-change-selection', callback);
  }

  onDidChangeHoistedItem(callback) {
    return this.itemBuffer.onDidChangeHoistedItem(callback);
  }

  onDidChangeFocusedItem(callback) {
    return this.itemBuffer.onDidChangeFocusedItem(callback);
  }

  onDidChangeItemPathFilter(callback) {
    return this.itemBuffer.onDidChangeItemPathFilter(callback);
  }

  onDidDestroy(callback) {
    return this.emitter.on('did-destroy', callback);
  }

  /*
  Section: State
  */

  hoist(item) {
    return this.hoistedItem = item != null ? item : this.selection.startItem;
  }

  unhoist() {
    return this.hoistedItem = this.outline.root;
  }

  focusIn(item) {
    item = item != null ? item : this.selection.startItem;
    if ((this.focusedItem === item) && item.hasChildren) {
      return this.hoistedItem = item;
    } else {
      return this.focusedItem = item != null ? item : this.selection.startItem;
    }
  }

  focusOut() {
    let newFocusItem;
    const {
      selection
    } = this;
    const {
      focusedItem
    } = this;
    let {
      startItem
    } = selection;
    let scrollDocumentY = this.scrollPoint.y;
    let selectedDocumentY = this.getRectForRange(selection.location, 1).y;
    const selectedWindowY = selectedDocumentY - scrollDocumentY;

    if (focusedItem) {
      newFocusItem = focusedItem.parent;
    } else {
      newFocusItem = this.hoistedItem;
    }

    if (newFocusItem.isOutlineRoot) {
      this.hoistedItem = newFocusItem;
    } else {
      this.focusedItem = newFocusItem;
    }

    startItem = this.getDisplayedSelfOrAncestor(startItem);
    this.moveSelectionToItems(startItem);
    scrollDocumentY = this.scrollPoint.y;
    selectedDocumentY = this.getRectForRange(this.selection.location, 1).y;
    const newSelectedWindowY = selectedDocumentY - scrollDocumentY;
    return this.scrollBy(0, newSelectedWindowY - selectedWindowY);
  }

  refreshFilter() {
    const {
      selection
    } = this;
    selection.prepareForMove();
    this.maintainScrollPoint(() => {
      return this.itemBuffer.bufferState = this.itemBuffer.bufferState;
    });
    selection.restoreAfterMove();
    this.moveSelectionToItems(selection);
    return this.scrollRangeToVisible();
  }

  revealItem() {
    const {
      selection
    } = this;
    const selectedItems = selection.displayedSelectedItems;
    selection.prepareForMove();
    this.editorState = {
      hoistedItem: null,
      itemPathFilter: ''
    };
    this.forceDisplayed(selectedItems, true);
    selection.restoreAfterMove();
    this.moveSelectionToItems(selection);
    return this.scrollRangeToVisible();
  }

  /*
  Section: Folding Items
  */

  // Public: Toggle folding status of current selection.
  fold(items, completely, allowCollapseAncestor) {
    let each;
    if (completely == null) { completely = false; }
    if (allowCollapseAncestor == null) { allowCollapseAncestor = true; }
    if (items == null) { items = this.selection.displayedSelectedItems; }
    if (!Array.isArray(items)) {
      items = [items];
    }

    const branches = Item.getCommonAncestors(items);
    const parentBranches = ((() => {
      const result = [];
      for (each of Array.from(branches)) {         if (each.hasChildren) {
          result.push(each);
        }
      }
      return result;
    })());

    if (parentBranches.length) {
      const expandedParentBranches = ((() => {
        const result1 = [];
        for (each of Array.from(parentBranches)) {           if (this.isExpanded(each)) {
            result1.push(each);
          }
        }
        return result1;
      })());
      if (parentBranches.length === expandedParentBranches.length) {
        return this.collapse(parentBranches, completely, allowCollapseAncestor);
      } else {
        return this.expand(parentBranches, completely, allowCollapseAncestor);
      }
    } else if (allowCollapseAncestor) {
      return this.collapse(items, completely);
    }
  }

  expand(items, completely, allowExpandAncestor) {
    let each;
    if (completely == null) { completely = false; }
    if (allowExpandAncestor == null) { allowExpandAncestor = true; }
    if (items == null) { items = this.selection.displayedSelectedItems; }
    if (!Array.isArray(items)) {
      items = [items];
    }

    const branches = Item.getCommonAncestors(items);
    let parentBranches = ((() => {
      const result = [];
      for (each of Array.from(branches)) {         if (each.hasChildren) {
          result.push(each);
        }
      }
      return result;
    })());
    if (!parentBranches.length) {
      let ancestor;
      if (ancestor = this.getDisplayedAncestor(items[0])) {
        parentBranches = [ancestor];
      }
    }

    if (completely) {
      return this.setExpandedState(parentBranches, true, true);
    } else {
      const expandableParentBranches = ((() => {
        const result1 = [];
        for (each of Array.from(parentBranches)) {           if (!this.isExpanded(each)) {
            result1.push(each);
          }
        }
        return result1;
      })());
      if (expandableParentBranches.length) {
        return this.setExpandedState(expandableParentBranches, true);
      }
    }
  }

  collapse(items, completely, allowCollapseAncestor) {
    let each;
    if (completely == null) { completely = false; }
    if (allowCollapseAncestor == null) { allowCollapseAncestor = true; }
    if (items == null) { items = this.selection.displayedSelectedItems; }
    if (!Array.isArray(items)) {
      items = [items];
    }

    const branches = Item.getCommonAncestors(items);
    const parentBranches = ((() => {
      const result = [];
      for (each of Array.from(branches)) {         if (each.hasChildren) {
          result.push(each);
        }
      }
      return result;
    })());
    if (!parentBranches.length) {
      let ancestor;
      if (ancestor = this.getDisplayedAncestor(items[0])) {
        const {
          selection
        } = this;
        this.moveSelectionToItems(ancestor, ancestor.bodyString.length);
        this.collapse(null, completely);
        return;
      }
    }

    if (completely) {
      return this.setExpandedState(parentBranches, false, true);
    } else {
      const collapsableParentBranches = ((() => {
        const result1 = [];
        for (each of Array.from(parentBranches)) {           if (!this.isCollapsed(each)) {
            result1.push(each);
          }
        }
        return result1;
      })());
      if (collapsableParentBranches.length) {
        return this.setExpandedState(collapsableParentBranches, false);
      }
    }
  }

  increaseExpansionLevel() {
    return this.setExpansionLevel(this.getExpansionLevel() + 1);
  }

  decreaseExpansionLevel() {
    return this.setExpansionLevel(this.getExpansionLevel() - 1);
  }

  getExpansionLevel() {
    let maxCollapsedDepth = Number.MAX_VALUE;
    let maxItemDepth = 0;

    this.itemBuffer.iterateLines(0, this.itemBuffer.getLineCount(), line => {
      const {
        item
      } = line;
      const {
        depth
      } = item;
      maxItemDepth = Math.max(depth, maxItemDepth);
      if (item.hasChildren && !this.isExpanded(item)) {
        return maxCollapsedDepth = Math.max(depth, maxCollapsedDepth);
      }
    });

    if (maxCollapsedDepth === Number.MAX_VALUE) {
      return maxItemDepth;
    } else {
      return maxCollapsedDepth;
    }
  }

  setExpansionLevel(level) {
    const items = this.hoistedItem.descendants;
    return this.maintainScrollPoint(() => {
      return this.itemBuffer.updateIndex(() => {
        let item;
        this.setCollapsed(((() => {
          const result = [];
          for (item of Array.from(items)) {             if (item.depth >= level) {
              result.push(item);
            }
          }
          return result;
        })()));
        return this.setExpanded(((() => {
          const result1 = [];
          for (item of Array.from(items)) {             if (item.depth < level) {
              result1.push(item);
            }
          }
          return result1;
        })()));
      });
    });
  }

  // Public: Return true of the given item is expanded.
  //
  // - `item` {Item} to check.
  isExpanded(item) {
    return this.itemBuffer.isExpanded(item);
  }

  // Public: Return true of the given item has some of its children visible and
  // others hidden.
  //
  // - `item` {Item} to check.
  isFiltered(item) {
    return this.itemBuffer.isFiltered(item);
  }

  // Public: Return true of the given item is collapsed.
  //
  // - `item` {Item} to check.
  isCollapsed(item) {
    return this.itemBuffer.isCollapsed(item);
  }

  isExplicitlyCollapsed(item) {
    return this.itemBuffer.isExplicitlyCollapsed(item);
  }

  getItemExpandedState(item) {
    return this.itemBuffer.getItemExpandedState(item);
  }

  // Public: Expand the given item(s).
  //
  // - `items` {Item} or {Array} of items to expand.
  setExpanded(items) {
    return this.setExpandedState(items, true);
  }

  // Public: Collapse the given item(s).
  //
  // - `items` {Item} or {Array} of items to collapse.
  setCollapsed(items) {
    return this.setExpandedState(items, false);
  }

  setExpandedState(items, expand, completely) {
    if (completely == null) { completely = false; }
    const {
      selection
    } = this;
    if (items == null) { items = selection.displayedSelectedItems; }
    if (!Array.isArray(items)) {
      items = [items];
    }

    if (completely) {
      items = Item.getCommonAncestors(items).map(each => each.branchItems);
      items = items.reduce(flatten, []);
    }

    this.maintainScrollPoint(() => {
      return this.itemBuffer.setExpandedState(items, expand, completely);
    });

    if (!this.itemBuffer.isChanging) {
      return this.moveSelectionToItems(selection);
    }
  }

  /*
  Section: Displayed Items
  */

  // Public: Determine if an {Item} is displayed in the editor's text buffer. A
  // displayed item isn't neccessarily visible because it might be scrolled off
  // screen. Displayed means that its body text is present and editable in the
  // buffer.
  //
  // - `item` {Item} to test.
  //
  // Returns {Boolean} indicating if item is displayed.
  isDisplayed(item) {
    return this.itemBuffer.isDisplayed(item);
  }

  // Public: Force the given {Item} to display in the editor's text buffer,
  // expanding ancestors, removing filters, and unhoisting items as needed.
  //
  // - `item` {Item} to make displayed.
  // - `showAncestors` (optional) {Boolean} defaults to false.
  forceDisplayed(item, showAncestors) {
    if (showAncestors == null) { showAncestors = false; }
    return this.itemBuffer.forceDisplayed(item, showAncestors);
  }

  // Public: Remove the given {Item}(s) from display in the editor's text
  // buffer, leaving all other items in place.
  //
  // - `item` {Item}(s) to hide.
  // - `hideDescendants` (optional) {Boolean} defaults to false.
  forceHidden(items, hideDescendants) {
    if (hideDescendants == null) { hideDescendants = false; }
    return this.itemBuffer.forceHidden(items, hideDescendants);
  }

  forceSelectionDisplayed(selection) {
    if (selection != null ? selection.startItem : undefined) {
      this.forceDisplayed(selection.startItem);
      this.forceDisplayed(selection.endItem);
      return this.moveSelectionToItems(
        selection.startItem,
        selection.startOffset,
        selection.endItem,
        selection.endOffset);
    } else {
      return this.moveSelectionToRange(0, 0);
    }
  }

  getDisplayedItemAtIndex(index) {
    return this.itemBuffer.getLine(index).item;
  }

  getDisplayedItemYOffsetAtIndex(index) {
    return this.itemBuffer.getLine(index).getYOffset();
  }

  getDisplayedItemIndexAtYOffset(yOffset) {
    return this.itemBuffer.getSpanInfoAtYOffset(yOffset).spanIndex;
  }

  setDisplayedItemHeightAtIndex(height, index) {
    return this.itemBuffer.getLine(index).setHeight(height);
  }

  // Public: Returns next displayed {Item} relative to given item.
  //
  // - `item` {Item}
  getNextDisplayedItem(item) {
    return this.itemBuffer.getNextDisplayedItem(item);
  }

  // Public: Returns previous displayed {Item} relative to given item.
  //
  // - `item` {Item}
  getPreviousDisplayedItem(item) {
    return this.itemBuffer.getPreviousDisplayedItem(item);
  }

  getDisplayedAncestor(item) {
    return this.itemBuffer.getDisplayedAncestor(item);
  }

  getDisplayedSelfOrAncestor(item) {
    return this.itemBuffer.getDisplayedSelfOrAncestor(item);
  }

  getPreviousDisplayedSibling(item) {
    return this.itemBuffer.getPreviousDisplayedSibling(item);
  }

  getNextDisplayedSibling(item) {
    return this.itemBuffer.getNextDisplayedSibling(item);
  }

  getFirstDisplayedDescendant(item) {
    return this.itemBuffer.getFirstDisplayedDescendant(item);
  }

  getLastDisplayedDescendant(item) {
    return this.itemBuffer.getLastDisplayedDescendant(item);
  }

  getFirstDisplayedDescendantOrSelf(item) {
    return this.itemBuffer.getFirstDisplayedDescendantOrSelf(item);
  }

  getLastDisplayedDescendantOrSelf(item) {
    return this.itemBuffer.getLastDisplayedDescendantOrSelf(item);
  }

  getDisplayedBodyCharacterRange(item) {
    return this.itemBuffer.getDisplayedBodyCharacterRange(item);
  }

  getDisplayedBranchCharacterRange(item) {
    return this.itemBuffer.getDisplayedBranchCharacterRange(item);
  }

  invalidateItem(item, range) {
    if (!range) {
      range = this.getDisplayedBodyCharacterRange(item);
      if (range) {
        range.length += 1; // Extend to include newline
        return this.invalidateRange(range);
      }
    }
  }

  invalidateRange(range) {
    return (this.nativeEditor != null ? this.nativeEditor.invalidateRange(range) : undefined);
  }

  /*
  Section: Computed Styles
  */

  getComputedStyle() {
    return this.styleSheet.getComputedStyleForElement(this.editorStyleElement, this.styleSheetComputedStyleCache);
  }

  getComputedStyleKeyPathForItem(item) {
    const attributes = Object.assign({}, item.attributes != null ? item.attributes : {});
    attributes['depth'] = item.depth;
    attributes['focusDepth'] = item.depth - ((this.focusedItem != null ? this.focusedItem.depth : undefined) != null ? (this.focusedItem != null ? this.focusedItem.depth : undefined) : 0);
    attributes['bodyContent'] = item.bodyContentString;
    if (item === this.focusedItem) {
      attributes['focused'] = 'true';
    }
    if (item === this.mouseOverItem) {
      attributes['mouseOver'] = 'true';
    }
    if (item === this.mouseOverItemHandle) {
      attributes['mouseOverHandle'] = 'true';
    }
    attributes[this.getItemExpandedState(item)] = 'true';
    if (attributes['leaf'] && (item.bodyString.length === 0)) {
      attributes['empty'] = 'true';
    }

    this.itemStyleElement.attributes = attributes;
    this.itemStyleElement.item = item;
    this.itemStyleElement.computedStyleKeyPath = null;
    return this.styleSheet.getComputedStyleKeyPathForElement(this.itemStyleElement, this.styleSheetComputedStyleCache);
  }

  getComputedStyleKeyPathForItemRun(item, run) {
    assert(this.itemStyleElement.item === item);
    this.runStyleElement.attributes = run.attributes != null ? run.attributes : {};
    this.runStyleElement.computedStyleKeyPath = null;
    return this.styleSheet.getComputedStyleKeyPathForElement(this.runStyleElement, this.styleSheetComputedStyleCache);
  }

  getComputedStyleMetadataForItemIDs(ids) {
    const hoistedDepth = this.hoistedItem.depth;
    const styles = [];
    for (var each of Array.from(this.outline.getItemsForIDs(ids))) {
      var left;
      styles.push(each.id);
      styles.push((left = each.getAttribute('data-type')) != null ? left : 'notype');
      styles.push(each.depth - hoistedDepth);
      styles.push(this.getComputedStyleKeyPathForItem(each));
      var runs = each.bodyHighlightedAttributedString.getRuns();
      styles.push(runs.length);
      for (var run of Array.from(runs)) {
        styles.push(this.getComputedStyleKeyPathForItemRun(each, run));
        styles.push(run.attributes.link != null ? run.attributes.link : '');
        styles.push(run.getLength());
      }
    }
    return styles;
  }

  // Public: Translate from a text buffer location to an {Item} offset.
  //
  // - `location` Text buffer character {Number} location.
  //
  // Returns {Object} with `item` and `offset` properties.
  getItemOffsetForLocation(location) {
    return this.itemBuffer.getItemOffsetForLocation(location);
  }

  // Public: Translate from item offset to the nearest valid text buffer
  // location.
  //
  // - `item` {Item} to lookup.
  // - `offset` {Number} offset into the items text.
  //
  // Returns text buffer character offset {Number}.
  getLocationForItemOffset(item, offset) {
    return this.itemBuffer.getLocationForItemOffset(item, offset);
  }

  getItemIDsInRange(location, length) {
    const ids = [];
    const spans = this.itemBuffer.getSpansInRange(location, length, true);
    for (var each of Array.from(spans)) {
      ids.push(each.item.id);
    }
    return ids;
  }

  // Public: Get text in the given range.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  getTextInRange(location, length) {
    return this.itemBuffer.substr(location, length);
  }

  insertText(string) {
    const {
      selection
    } = this;
    return this.replaceRangeWithString(selection.location, selection.length, string);
  }

  /*
  insertText: (insertedText) ->
      selectionRange = @selection
      undoManager = @outline.undoManager

      if selectionRange.isTextMode
        if not (insertedText instanceof AttributedString)
          insertedText = new AttributedString(insertedText)
          insertedText.addAttributesInRange(@getTypingFormattingTags(), 0, -1)

        focusItem = selectionRange.focusItem
        startOffset = selectionRange.startOffset
        endOffset = selectionRange.endOffset

        focusItem.replaceBodyTextInRange(insertedText, startOffset, endOffset - startOffset)
        @moveSelectionRange(focusItem, startOffset + insertedText.length)
      else
        @moveSelectionRange(@insertItem(insertedText))
  */

  // Public: Replace the given range with a string.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  // - `string` {String} to insert.
  replaceRangeWithString(location, length, string, fromNativeEditorHack) {
    if (!this.isUpdatingNativeBuffer) {
      const {
        outline
      } = this;
      if (fromNativeEditorHack) {
        this.isUpdatingItemBuffer++;
      } else {
        this._beginMaintainScrollPoint();
      }
      this.itemBuffer.updateOutline(() => {
        return outline.groupUndoAndChanges(() => {
          return this.itemBuffer.replaceRange(location, length, string);
        });
      });
      if (fromNativeEditorHack) {
        return this.isUpdatingItemBuffer--;
      } else {
        this._endMaintainScrollPoint();
        this.moveSelectionToRange(location + string.length);
        return this.scrollRangeToVisible();
      }
    }
  }

  // Public: Replace the given range with a items.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  // - `items` {Array} of {Item}s to insert.
  replaceRangeWithItems(location, length, items) {
    let each;
    const {
      outline
    } = this;
    const {
      undoManager
    } = outline;
    const insertAtItemOffset = this.getItemOffsetForLocation(location);
    const insertAtItem = insertAtItemOffset != null ? insertAtItemOffset.item : undefined;
    items = Item.flattenItemHiearchy(items);
    const itemsString = ((() => {
      const result = [];
      for (each of Array.from(items)) {         result.push(each.bodyString);
      }
      return result;
    })()).join('\n');
    const itemSpans = ((() => {
      const result1 = [];
      for (each of Array.from(items)) {         result1.push(this.itemBuffer.createSpanForItem(each));
      }
      return result1;
    })());

    this.maintainScrollPoint(() => {
      return this.itemBuffer.updateOutline(() => {
        return outline.groupUndoAndChanges(() => {
          if (insertAtItem) {
            for (each of Array.from(items)) {
              each.indent += (insertAtItem.depth - 1);
            }
          }
          return this.itemBuffer.replaceRange(location, length, itemsString, itemSpans);
        });
      });
    });

    this.moveSelectionToRange(location + itemsString.length);
    return this.scrollRangeToVisible();
  }

  // Public: Set selection by character locations in text buffer.
  //
  // - `headLocation` Selection focus character {Number} location.
  // - `anchorLocation` (optional) Selection anchor character {Number} location.
  moveSelectionToRange(headLocation, anchorLocation, selectionAffinity) {
    this.typingAttributes = null;
    if (anchorLocation == null) { anchorLocation = headLocation; }
    headLocation = Math.max(0, headLocation);
    headLocation = Math.min(headLocation, this.textLength);
    anchorLocation = Math.max(0, anchorLocation);
    anchorLocation = Math.min(anchorLocation, this.textLength);

    // Don't allow collapsed select at end of buffer in trailing newline
    // region.
    if ((anchorLocation > 0) && (anchorLocation === headLocation) && (anchorLocation === this.itemBuffer.getLength())) {
      anchorLocation--;
      headLocation--;
    }

    const location = Math.min(headLocation, anchorLocation);
    const length = Math.abs(anchorLocation - headLocation);

    const nsRange = this.nativeEditor.selectedRange;
    if ((location !== nsRange.location) || (length !== nsRange.length)) {
      return this.nativeEditor.selectedRange = {
        location,
        length
      };
    }
  }

  // Public: Set selection by {Item}.
  //
  // - `headItem` Selection head {Item}
  // - `headOffset` (optional) Selection head offset index. Or `undefined`
  //    when selecting at item level.
  // - `anchorItem` (optional) Selection anchor {Item}
  // - `anchorOffset` (optional) Selection anchor offset index. Or `undefined`
  //    when selecting at item level.
  moveSelectionToItems(headItem, headOffset, anchorItem, anchorOffset, selectionAffinity) {
    let end, left, left1, start;
    if (((headItem != null ? headItem.startItem : undefined) != null) || ((headItem != null ? headItem.start : undefined) != null)) {
      const selection = headItem;
      ({
        headItem
      } = selection);
      ({
        headOffset
      } = selection);
      ({
        anchorItem
      } = selection);
      ({
        anchorOffset
      } = selection);
      if (headItem == null) { headItem = selection.startItem; }
      if (headOffset == null) { headOffset = selection.startOffset; }
      if (anchorItem == null) { anchorItem = selection.endItem; }
      if (anchorOffset == null) { anchorOffset = selection.endOffset; }
      ({
        start
      } = selection);
      ({
        end
      } = selection);
    }

    if (!headItem) {
      this.moveSelectionToRange(start != null ? start : 0, end != null ? end : 0);
      return;
    }

    if (headOffset == null) { headOffset = 0; }
    if (headOffset === -1) {
      headOffset = headItem.bodyString.length;
    }
    if (anchorItem) {
      if (anchorOffset == null) { anchorOffset = 0; }
      if (anchorOffset === -1) {
        anchorOffset = anchorItem.bodyString.length;
      }
    } else {
      anchorItem = headItem;
      anchorOffset = headOffset;
    }

    if ((headItem === anchorItem) && (headOffset === anchorOffset)) {
      headOffset = Math.min(headOffset, headItem.bodyString.length);
      anchorOffset = Math.min(anchorOffset, anchorItem.bodyString.length);
    } else {
      headOffset = Math.min(headOffset, headItem.bodyString.length + 1);
      anchorOffset = Math.min(anchorOffset, anchorItem.bodyString.length + 1);
    }

    const focusLocation = (left = this.getLocationForItemOffset(headItem, headOffset)) != null ? left : 0;
    const anchorLocation = (left1 = this.getLocationForItemOffset(anchorItem, anchorOffset)) != null ? left1 : focusLocation;

    return this.moveSelectionToRange(focusLocation, anchorLocation);
  }

  selectWord() {
    return this.nativeEditor.selectWord();
  }

  selectSentence() {
    return this.nativeEditor.selectSentence();
  }

  selectItem() {
    return this.moveSelectionToItems(this.selection.selectionByExtendingToItem());
  }

  selectBranch() {
    return this.moveSelectionToItems(this.selection.selectionByExtendingToBranch());
  }

  selectAll() {
    return this.moveSelectionToRange(0, this.textLength);
  }

  expandSelection() {
    return this.nativeEditor.expandSelection();
  }

  contractSelection() {
    return this.nativeEditor.contractSelection();
  }

  focus() {
    return (this.nativeEditor != null ? this.nativeEditor.focus() : undefined);
  }

  maintainScrollPoint(callback) {
    this._beginMaintainScrollPoint();
    callback();
    return this._endMaintainScrollPoint();
  }

  _beginMaintainScrollPoint() {
    if (this.maintainScrollPointCount === 0) {
      const {
        scrollPoint
      } = this;
      const characterIndex = this.getCharacterIndexForPoint(0, scrollPoint.y);
      const rect = this.getRectForRange(characterIndex, 1);
      this.maintainScrollPointData = {
        scrollPoint,
        characterIndex,
        characterIndexOffset: scrollPoint.y - rect.y
      };
    }
    return this.maintainScrollPointCount++;
  }

  _endMaintainScrollPoint() {
    this.maintainScrollPointCount--;
    if (this.maintainScrollPointCount === 0) {
      const data = this.maintainScrollPointData;
      const rect = this.getRectForRange(Math.min(data.characterIndex, this.textLength), 1);
      const {
        characterIndexOffset
      } = data;
      this.maintainScrollPointData = null;
      return this.scrollPoint = {
        x: rect.x,
        y: rect.y + characterIndexOffset
      };
    }
  }

  // Public: Adjust {::scrollPoint} by the given delta.
  //
  // - `xDelta` {Number} scroll point x delta.
  // - `yDelta` {Number} scroll point y delta.
  scrollBy(xDelta, yDelta) {
    const p = this.scrollPoint;
    p.x += xDelta;
    p.y += yDelta;
    return this.scrollPoint = p;
  }

  // Public: Scroll the given range to visible in the text buffer.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  scrollRangeToVisible(location, length) {
    if (this.maintainScrollPointCount) {
      return;
    }

    if (location == null) {
      const {
        selection
      } = this;
      ({
        location
      } = selection);
      ({
        length
      } = selection);
    }

    return this.nativeEditor.scrollRangeToVisible({
      location,
      length
    });
  }

  // Public: Get rectangle for the given character range.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  //
  // Returns {Object} with `x`, `y`, `width`, and `height` keys.
  getRectForRange(location, length) {
    const {
      textLength
    } = this;
    location = Math.min(location, textLength);
    length = Math.min(length, textLength - location);
    return this.nativeEditor.getRectForRange({
      location,
      length
    });
  }

  // Public: Get character index for the given point.
  //
  // - `x` {Number} x position.
  // - `y` {Number} y position.
  //
  // Returns {Number} character index.
  getCharacterIndexForPoint(x, y) {
    return this.nativeEditor.getCharacterIndexForPoint({
      x,
      y
    });
  }

  /*
  Section: Insert
  */

  insertNewline(e, autoIndent, autoFormat) {
    if (autoIndent == null) { autoIndent = true; }
    if (autoFormat == null) { autoFormat = true; }
    const {
      outline
    } = this;
    let {
      selection
    } = this;

    this.maintainScrollPoint(() => {
      return outline.groupUndo(() => {
        let match;
        if (!selection.isCollapsed) {
          this.itemBuffer.updateOutline(() => {
            return this.itemBuffer.replaceRange(selection.location, selection.length, '');
          });
          this.moveSelectionToRange(selection.location);
          ({
            selection
          } = this);
        }

        const {
          startItem
        } = selection;

        if (!startItem) {
          this.insertItem();
          return;
        }

        const startItemSpan = this.itemBuffer.getItemSpanForItem(startItem);
        const {
          startOffset
        } = selection;

        if (autoFormat && Birch.preferences.get('BAutoformatListsAsYouType')) {
          match = startItem.bodyString.match(/(^- )(.*)/);
        }

        const prefix = (match != null ? match[1] : undefined) != null ? (match != null ? match[1] : undefined) : '';
        const content = (match != null ? match[2] : undefined) != null ? (match != null ? match[2] : undefined) : startItem.bodyString;
        const lead = prefix.length;

        if ((startOffset <= lead) && (!prefix || content)) {
          this.insertItem('', true, autoIndent);
          return this.moveSelectionToItems(startItem, startOffset);
        } else if ((startOffset === lead) && (prefix && !content)) {
          return startItem.bodyString = '';
        } else {
          const splitText = startItem.bodyAttributedSubstringFromRange(startOffset, -1);
          startItem.replaceBodyRange(startOffset, -1, '');
          this.moveSelectionToItems(startItem, -1);
          if (prefix && (splitText.string.indexOf(prefix) !== 0)) {
            splitText.insertText(0, prefix);
            const insertedItem = this.insertItem(splitText, false, autoIndent);
            return this.moveSelectionToItems(insertedItem, prefix.length);
          } else {
            return this.insertItem(splitText, false, autoIndent);
          }
        }
      });
    });
    return this.scrollRangeToVisible();
  }

  insertNewlineWithoutIndent(e) {
    return this.insertNewline(e, false, false);
  }

  insertNewlineAbove() {
    return this.insertItem('', true);
  }

  insertNewlineBelow() {
    return this.insertItem('');
  }

  insertItem(text, above, autoIndent) {
    let insertBefore;
    if (text == null) { text = ''; }
    if (above == null) { above = false; }
    if (autoIndent == null) { autoIndent = true; }
    const {
      outline
    } = this;
    const {
      selectedItems
    } = this.selection;
    const firstSelected = selectedItems[0];
    const lastSelected = selectedItems[selectedItems.length - 1];
    const insertItem = outline.createItem(text);
    const insetItemDepth = null;

    if (above) {
      if (!firstSelected) {
        insertBefore = this.firstDisplayedItem;
      } else {
        insertBefore = firstSelected;
      }
    } else {
      if (!lastSelected) {
        insertBefore = this.glastDisplayedItem != null ? this.glastDisplayedItem.nextBranch : undefined;
      } else {
        insertBefore = this.getNextDisplayedItem(lastSelected);
        if (!lastSelected.contains(insertBefore)) {
          insertBefore = lastSelected.nextBranch;
        }
      }
    }

    if (!insertBefore) {
      insertBefore = (lastSelected != null ? lastSelected.nextBranch : undefined) != null ? (lastSelected != null ? lastSelected.nextBranch : undefined) : this.hoistedItem.nextBranch;
    }

    if (autoIndent) {
      insertItem.indent = Math.max((lastSelected != null ? lastSelected.depth : undefined) != null ? (lastSelected != null ? lastSelected.depth : undefined) : 0, (insertBefore != null ? insertBefore.depth : undefined) != null ? (insertBefore != null ? insertBefore.depth : undefined) : 0, this.hoistedItem.depth + 1);
    } else {
      insertItem.indent = this.hoistedItem.depth + 1;
    }

    this.maintainScrollPoint(() => {
      outline.groupUndoAndChanges(() => outline.insertItemsBefore(insertItem, insertBefore));
      this.forceDisplayed(insertItem);
      return this.moveSelectionToItems(insertItem);
    });

    this.scrollRangeToVisible();
    this.focus();

    return insertItem;
  }


  // Three items to consider.
  //
  // - Level of item being moved.
  // - Item to insert after.
  // - Item to insert before.
  // - Levels of
  //
  // Generally insert after and insert before items should be visible. There
  // may be hidden items between them. Problem is to figure out where to insert
  // relative to those hidden items.
  //
  // Must not insert such that moved item captures invisible items. Because
  // then those items will "stick" to the moved item so the move is not
  // reversable.
  _getInsertBeforeItemFromInsertAfterItemAtDepth(insertAfterItem, depth) {
    //return @getFirstDisplayedDescendant(insertAfterItem) ? insertAfterItem.nextBranch # old way

    let each = insertAfterItem != null ? insertAfterItem.nextItem : undefined;
    while (each && !this.isDisplayed(each) && (each.depth > depth)) {
      each = each.nextItem;
    }
    return each;
  }

  /*
  Section: Move Lines
  */

  moveLinesUp() {
    return this._moveLinesInDirection('up');
  }

  moveLinesDown() {
    return this._moveLinesInDirection('down');
  }

  moveLinesLeft() {
    return this._moveLinesInDirection('left');
  }

  moveLinesRight() {
    return this._moveLinesInDirection('right');
  }

  _moveLinesInDirection(direction) {
    let each;
    const {
      selection
    } = this;
    const moveItems = selection.displayedAncestorSelectedItems;
    const lastMoveItem = moveItems[moveItems.length - 1];

    if (moveItems.length) {
      let insertAfterItem;
      const {
        outline
      } = this;
      const {
        undoManager
      } = outline;
      const minDepth = this.hoistedItem.depth + 1;
      let minMovedItemDepth = Number.MAX_VALUE;
      for (each of Array.from(moveItems)) {
        minMovedItemDepth = Math.min(each.depth, minMovedItemDepth);
      }
      const displayedItems = ((() => {
        const result = [];
        for (each of Array.from(this.itemBuffer.getSpans(0, this.itemBuffer.getSpanCount()))) {           result.push(each.item);
        }
        return result;
      })());
      const items = moveItems.concat(selection.trailingHiddenDescendentItems);
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      const dontShiftItems = new Set;
      let insertBeforeItem = null;
      let indentDelta = 0;

      switch (direction) {
        case 'up':
          if (!(insertBeforeItem = this.getPreviousDisplayedItem(firstItem))) {
            return;
          }
          if (insertAfterItem = this.getPreviousDisplayedItem(insertBeforeItem)) {
            insertBeforeItem = this._getInsertBeforeItemFromInsertAfterItemAtDepth(insertAfterItem, minMovedItemDepth);
          }
          break;

        case 'down':
          if (insertAfterItem = this.getNextDisplayedItem(lastItem)) {
            insertBeforeItem = this._getInsertBeforeItemFromInsertAfterItemAtDepth(insertAfterItem, minMovedItemDepth);
          } else {
            return;
          }
          break;

        case 'left':
          indentDelta = -1;
          for (each of Array.from(items)) {
            if (!this.isDisplayed(each)) {
              var ancestor = this.getDisplayedAncestor(each);
              if ((ancestor != null) && (ancestor.depth === minDepth)) {
                dontShiftItems.add(each);
              }
            }
          }
          break;

        case 'right':
          indentDelta = 1;
          break;
      }

      // left or right case
      if (indentDelta !== 0) {
        minMovedItemDepth = Math.max(minDepth, minMovedItemDepth + indentDelta);
        insertBeforeItem = this._getInsertBeforeItemFromInsertAfterItemAtDepth(lastItem, minMovedItemDepth);
      }

      this.maintainScrollPoint(() => {
        selection.prepareForMove();
        this.itemBuffer.ignoreItemsAddedToOutline++;
        outline.groupUndoAndChanges(function() {
          outline.removeItems(items);
          if (indentDelta) {
            for (each of Array.from(items)) {
              if (!dontShiftItems.has(each)) {
                each.indent = Math.max(minDepth, each.indent + indentDelta);
              }
            }
          }
          return outline.insertItemsBefore(items, insertBeforeItem);
        });
        this.itemBuffer.ignoreItemsAddedToOutline--;
        this.forceDisplayed(displayedItems);
        selection.restoreAfterMove();
        return this.moveSelectionToItems(selection);
      });
      return this.scrollRangeToVisible();
    }
  }

  groupLines() {
    const {
      selection
    } = this;
    let items = selection.displayedAncestorSelectedItems.concat(selection.trailingHiddenDescendentItems);

    if (items.length > 0) {
      const {
        outline
      } = this;
      const first = items[0];
      const group = outline.createItem('');
      this.maintainScrollPoint(() => {
        return outline.groupUndo(() => {
          first.parent.insertChildrenBefore(group, first);
          outline.removeItems(items);
          items = Item.buildItemHiearchy(items);
          return this.moveBranches(items, group, null, {scrollRangeToVisible: false});
        });
      });
      this.moveSelectionToItems(group);
      return this.scrollRangeToVisible();
    }
  }

  duplicateLines() {
    const {
      selection
    } = this;
    const items = selection.displayedAncestorSelectedItems.concat(selection.trailingHiddenDescendentItems);

    if (items.length > 0) {
      const {
        outline
      } = this;
      const collapsedClones = [];
      const clonedItems = [];

      for (var each of Array.from(items)) {
        clonedItems.push(each.clone(false, (oldID, cloneID, clonedItem) => {
          const oldItem = outline.getItemForID(oldID);
          if (oldItem === selection.startItem) {
            selection.startItem = clonedItem;
          }
          if (oldItem === selection.endItem) {
            selection.endItem = clonedItem;
          }
          if (this.isCollapsed(oldItem)) {
            return collapsedClones.push(clonedItem);
          }
        })
        );
      }

      const last = items[items.length - 1];
      const insertBefore = last.nextItem;

      this.maintainScrollPoint(() => {
        return outline.groupUndoAndChanges(() => {
          outline.insertItemsBefore(clonedItems, insertBefore);
          return this.setCollapsed(collapsedClones);
        });
      });
      this.moveSelectionToItems(selection);
      return this.scrollRangeToVisible();
    }
  }

  deleteLines() {
    const {
      selection
    } = this;
    const items = selection.displayedAncestorSelectedItems.concat(selection.trailingHiddenDescendentItems);

    if (items.length) {
      const displayedItems = (Array.from(this.itemBuffer.getSpans(0, this.itemBuffer.getSpanCount())).map((each) => each.item));
      const spanIndex = this.itemBuffer.getItemSpanForItem(items[0]).getSpanIndex();
      const {
        outline
      } = this;

      this.maintainScrollPoint(() => {
        return outline.groupUndo(() => {
          outline.beginChanges();
          outline.removeItems(items);
          return outline.endChanges(() => {
            return this.forceDisplayed(_.difference(displayedItems, items));
          });
        });
      });

      let nextSelectedItem = __guard__(this.itemBuffer.getSpan(spanIndex), x => x.item);
      if (nextSelectedItem == null) { nextSelectedItem = __guard__(this.itemBuffer.getSpan(spanIndex - 1), x1 => x1.item); }
      if (nextSelectedItem) {
        this.moveSelectionToItems(nextSelectedItem);
      }
      return this.scrollRangeToVisible();
    }
  }

  /*
  Section: Move Branches
  */

  moveBranchesUp() {
    return this._moveBranchesInDirection('up');
  }

  moveBranchesDown() {
    return this._moveBranchesInDirection('down');
  }

  moveBranchesLeft() {
    return this._moveBranchesInDirection('left');
  }

  moveBranchesRight() {
    return this._moveBranchesInDirection('right');
  }

  _moveBranchesInDirection(direction) {
    const items = Item.getCommonAncestors(this.selection.displayedAncestorSelectedItems);

    if (items.length > 0) {
      let newNextSibling, newParent;
      const startItem = items[0];
      newNextSibling;
      newParent;

      if (direction === 'up') {
        newNextSibling = this.getPreviousDisplayedItem(startItem);
        if (newNextSibling) {
          newParent = newNextSibling.parent;
        }
      } else if (direction === 'down') {
        const endItem = items[items.length - 1].lastBranchItem;
        const newPreviouseItem = this.getNextDisplayedItem(endItem);
        if (newPreviouseItem) {
          newNextSibling = this.getNextDisplayedItem(newPreviouseItem);
          if (newNextSibling) {
            newParent = newNextSibling.parent;
          } else {
            newParent = newPreviouseItem.parent;
          }
        }
      } else if (direction === 'left') {
        const startItemParent = startItem.parent;
        if (startItemParent !== this.hoistedItem) {
          newParent = startItemParent.parent;
          newNextSibling = this.getNextDisplayedSibling(startItemParent);
          while (newNextSibling && Array.from(items).includes(newNextSibling)) {
            newNextSibling = this.getNextDisplayedSibling(newNextSibling);
          }
        }
      } else if (direction === 'right') {
        newParent = this.getPreviousDisplayedSibling(startItem);
      }

      if (newParent) {
        return this.moveBranches(items, newParent, newNextSibling);
      }
    }
  }

  groupBranches() {
    const items = Item.getCommonAncestors(this.selection.displayedAncestorSelectedItems);
    if (items.length > 0) {
      const {
        outline
      } = this;
      const first = items[0];
      outline.groupUndo(() => {
        const group = outline.createItem('');
        this.maintainScrollPoint(() => {
          first.parent.insertChildrenBefore(group, first);
          return this.moveBranches(items, group);
        });
        return this.moveSelectionToItems(group);
      });
      return this.scrollRangeToVisible();
    }
  }

  duplicateBranches() {
    const {
      selection
    } = this;
    const items = Item.getCommonAncestors(selection.displayedAncestorSelectedItems);

    if (items.length > 0) {
      const {
        outline
      } = this;
      const expandedClones = [];
      const clonedItems = [];

      for (var each of Array.from(items)) {
        clonedItems.push(each.clone(true, (oldID, cloneID, clonedItem) => {
          const oldItem = outline.getItemForID(oldID);
          if (oldItem === selection.startItem) {
            selection.startItem = clonedItem;
          }
          if (oldItem === selection.endItem) {
            selection.endItem = clonedItem;
          }
          if (this.isExpanded(oldItem)) {
            return expandedClones.push(clonedItem);
          }
        })
        );
      }

      const last = items[items.length - 1];
      const insertBefore = last.nextSibling;
      const parent = (insertBefore != null ? insertBefore.parent : undefined) != null ? (insertBefore != null ? insertBefore.parent : undefined) : items[0].parent;

      this.maintainScrollPoint(() => {
        this.setExpanded(expandedClones);
        return parent.insertChildrenBefore(clonedItems, insertBefore);
      });
      this.moveSelectionToItems(selection);
      return this.scrollRangeToVisible();
    }
  }

  promoteChildBranches() {
    const item = this.selection.startItem;
    if (item) {
      this.moveBranches(item.children, item.parent, item.nextSibling);
      return this.outline.undoManager.setActionName('Promote Children');
    }
  }

  demoteTrailingSiblingBranches() {
    const item = this.selection.startItem;
    if (item) {
      const trailingSiblings = [];

      let each = item.nextSibling;
      while (each) {
        trailingSiblings.push(each);
        each = each.nextSibling;
      }

      if (trailingSiblings.length > 0) {
        this.moveBranches(trailingSiblings, item, null);
        return this.outline.undoManager.setActionName('Demote Siblings');
      }
    }
  }

  moveBranchesToParent(items, newParent) {
    const selectedCommonAncestors = Item.getCommonAncestors(items != null ? items : this.selection.displayedAncestorSelectedItems);
    for (var each of Array.from(selectedCommonAncestors)) {
      if ((each === newParent) || each.contains(newParent)) {
        return;
      }
    }

    const {
      selectedItems
    } = this.selection;
    let nextSelection = this.getPreviousDisplayedItem(selectedItems[0]);
    if (!nextSelection) {
      nextSelection = this.getNextDisplayedItem(selectedItems[selectedItems.length - 1]);
    }
    this.maintainScrollPoint(() => newParent.insertChildrenBefore(selectedCommonAncestors, newParent.firstChild));
    if (nextSelection) {
      this.moveSelectionToItems(nextSelection);
    }
    return this.scrollRangeToVisible();
  }

  moveBranches(items, newParent, newNextSibling, options) {
    let each;
    if (options == null) { options = {}; }
    if (options.moveSelectionWithItems == null) { options.moveSelectionWithItems = true; }
    if (options.scrollRangeToVisible == null) { options.scrollRangeToVisible = true; }

    items = Item.getCommonAncestors(items != null ? items : this.selection.displayedAncestorSelectedItems);
    for (each of Array.from(items)) {
      if ((each === newParent) || each.contains(newParent)) {
        return;
      }
    }

    if (items.length === 0) {
      return;
    }

    if (items[0] === newNextSibling) {
      return;
    }

    const {
      outline
    } = this;
    let {
      selection
    } = this;
    const itemsOutline = items[0].outline;

    assert(newParent.outline === outline, 'newParent must be in editor outline');
    assert(!newNextSibling || (newNextSibling.outline === outline), 'newNextSibling must be in editor outline');

    for (each of Array.from(items)) {
      assert(each.outline === itemsOutline, 'items must all be part of same outline');
    }

    if (outline !== itemsOutline) {
      itemsOutline.groupUndoAndChanges(() => Item.removeItemsFromParents(items));
      const importedItems = [];
      for (each of Array.from(items)) {
        importedItems.push(outline.importItem(each));
      }
      items = importedItems;
    }

    // If new parent is displayed then make sure that all visible moved items
    // are also displayed after the move.
    const forceDisplayItems = [];
    if (this.isDisplayed(newParent)) {
      for (each of Array.from(items)) {
        if (this.isDisplayed(each)) {
          forceDisplayItems.push(each);
        }
        for (each of Array.from(each.descendants)) {
          if (this.isDisplayed(each)) {
            forceDisplayItems.push(each);
          }
        }
      }
    }

    // If don't want to move selection with moved branches then first determine
    // if selection is part of moved branches and if so move selection before
    // first branch, or after last branch.
    if (!options.moveSelectionWithItems) {
      let endItem, startItem;
      let moveSelectionAwayFromItems = false;
      if (startItem = selection.startItem) {
        for (each of Array.from(items)) {
          if ((each === startItem) || each.contains(startItem)) {
            moveSelectionAwayFromItems = true;
          }
        }
      }
      if (endItem = selection.endItem) {
        for (each of Array.from(items)) {
          if ((each === endItem) || each.contains(endItem)) {
            moveSelectionAwayFromItems = true;
          }
        }
      }
      if (moveSelectionAwayFromItems) {
        let left, newStartItem;
        if ((newStartItem = (left = this.getNextDisplayedItem(items[items.length - 1].lastBranchItem)) != null ? left : this.getPreviousDisplayedItem(items[0]))) {
          selection = {startItem: newStartItem};
        } else {
          selection = {start: 0};
        }
      }
    }

    if (typeof selection.prepareForMove === 'function') {
      selection.prepareForMove();
    }

    this.maintainScrollPoint(() => {
      // Shouldn't manaully expand parents here... instead should get visible items of the moved branches
      // Make the outline change. Then manually make appropriate items visible in the buffer.
      outline.groupUndoAndChanges(function() {
        Item.removeItemsFromParents(items);
        return newParent.insertChildrenBefore(items, newNextSibling);
      });
      return this.forceDisplayed(forceDisplayItems);
    });

    if (typeof selection.restoreAfterMove === 'function') {
      selection.restoreAfterMove();
    }
    this.moveSelectionToItems(selection);

    if (options.scrollRangeToVisible) {
      return this.scrollRangeToVisible();
    }
  }

  deleteBranches(items) {
    items = Item.getCommonAncestors(items != null ? items : this.selection.displayedAncestorSelectedItems);
    if (items.length) {
      const spanIndex = this.itemBuffer.getItemSpanForItem(items[0]).getSpanIndex();
      this.maintainScrollPoint(() => {
        return this.outline.groupUndoAndChanges(() => Item.removeItemsFromParents(items));
      });
      let nextSelection = __guard__(this.itemBuffer.getSpan(spanIndex), x => x.item);
      if (nextSelection == null) { nextSelection = __guard__(this.itemBuffer.getSpan(spanIndex - 1), x1 => x1.item); }
      if (nextSelection) {
        this.moveSelectionToItems(nextSelection);
      }
      return this.scrollRangeToVisible();
    }
  }

  toggleTypingAttribute(name, value) {
    const {
      typingAttributes
    } = this;
    if (typingAttributes[name] !== undefined) {
      delete typingAttributes[name];
    } else {
      typingAttributes[name] = value || null;
    }
    return this.typingAttributes = typingAttributes;
  }

  toggleTextAttribute(name, attributes) {
    if (attributes == null) { attributes = {}; }
    const {
      startItem
    } = this.selection;
    const {
      selection
    } = this;
    if (selection.length === 0) {
      return this.toggleTypingAttribute(name, attributes);
    } else if (startItem) {
      const tagAttributes = startItem.getBodyAttributeAtIndex(name, selection.startOffset || 0);
      const addingTag = tagAttributes === undefined;
      return this._transformSelectedText(function(eachItem, start, end) {
        if (addingTag) {
          return eachItem.addBodyAttributeInRange(name, attributes, start, end - start);
        } else {
          return eachItem.removeBodyAttributeInRange(name, start, end - start);
        }
      });
    }
  }

  clearFormatting() {
    const {
      selection
    } = this;
    if (selection.length === 0) {
      const longestRange = {};
      const {
        startItem
      } = selection;
      let {
        startOffset
      } = selection;
      const startTextLength = startItem.bodyString.length;

      if (startTextLength === 0) {
        return;
      }

      if (startOffset === startTextLength) {
        startOffset--;
      }

      const attributes = startItem.getBodyAttributesAtIndex(startOffset, null, longestRange);
      if (!Object.keys(attributes).length) {
        return;
      }

      this.moveSelectionToItems(startItem, longestRange.location, startItem, longestRange.end);
    }

    return this._transformSelectedText(function(eachItem, start, end) {
      const attributedString = new AttributedString(eachItem.bodyString.substring(start, end));
      return eachItem.replaceBodyRange(start, end - start, attributedString);
    });
  }

  upperCase() {
    return this._transformSelectedText((item, start, end) => item.replaceBodyRange(start, end - start, item.bodyString.substring(start, end).toUpperCase()));
  }

  lowerCase() {
    return this._transformSelectedText((item, start, end) => item.replaceBodyRange(start, end - start, item.bodyString.substring(start, end).toLowerCase()));
  }

  _transformSelectedText(transform) {
    if (this.selection.isCollapsed) {
      this.selectWord();
    }

    const {
      selection
    } = this;
    const {
      outline
    } = this;

    this.maintainScrollPoint(() => outline.groupUndoAndChanges(function() {
      const {
        startItem
      } = selection;
      const {
        startOffset
      } = selection;
      const {
        endItem
      } = selection;
      const {
        endOffset
      } = selection;

      return Array.from(selection.displayedAncestorSelectedItems).map((each) =>
        (each === startItem) && (each === endItem) ?
          transform(each, startOffset, endOffset)
        : each === startItem ?
          transform(each, startOffset, each.bodyString.length)
        : each === endItem ?
          transform(each, 0, endOffset)
        :
          transform(each, 0, each.bodyString.length));
    }));

    return this.moveSelectionToItems(selection);
  }

  insertDate(completedCallback) {
    return this.getDateFromUser('Insert Date', '%@', date => {
      if (date) {
        this.insertText(DateTime.format(date, false, false));
        return (typeof completedCallback === 'function' ? completedCallback(true) : undefined);
      } else {
        return (typeof completedCallback === 'function' ? completedCallback(false) : undefined);
      }
    });
  }

  /*
  Section: Util
  */

  getItemAttributesFromUser(placeholder, callback) {
    return this.nativeEditor.getItemAttributesFromUserCallback(placeholder, callback);
  }

  getDateFromUser(placeholder, stringTemplate, callback) {
    return this.nativeEditor.getDateFromUserDateStringTemplateCallback(placeholder, stringTemplate, callback);
  }

  setAttribute(items, name, value, scrollRangeToVisible) {
    if (scrollRangeToVisible == null) { scrollRangeToVisible = true; }
    const attributes = {};
    attributes[name] = value;
    return this.setAllAttributes(items, attributes, scrollRangeToVisible);
  }

  setAllAttributes(items, attributes, scrollRangeToVisible) {
    if (scrollRangeToVisible == null) { scrollRangeToVisible = true; }
    const {
      outline
    } = this;
    const {
      selection
    } = this;
    if (items == null) { items = selection.displayedSelectedItems; }
    this.maintainScrollPoint(() => outline.groupUndoAndChanges(function() {
      const attributeNames = Object.keys(attributes);
      return Array.from(items).map((each) =>
        Array.from(attributeNames).map((eachName) =>
          each.setAttribute(eachName, attributes[eachName])));
    }));
    this.moveSelectionToItems(selection);

    if (scrollRangeToVisible) {
      return this.scrollRangeToVisible();
    }
  }

  hasAttribute(name, items) {
    return this.hasAllAttributes([name], items);
  }

  hasAllAttributes(attributes, items) {
    if (items == null) { items = this.selection.displayedSelectedItems; }
    if (items) {
      for (var eachItem of Array.from(items)) {
        for (var eachAttribute of Array.from(attributes)) {
          if (!eachItem.hasAttribute(eachAttribute)) {
            return false;
          }
        }
      }
      return true;
    } else {
      return false;
    }
  }

  toggleAttribute(name, value, items, scrollRangeToVisible) {
    if (value == null) { value = ''; }
    if (scrollRangeToVisible == null) { scrollRangeToVisible = true; }
    if (items == null) { items = this.selection.displayedSelectedItems; }
    if (this.hasAttribute(name, items)) {
      value = null;
    }
    return this.setAttribute(items, name, value, scrollRangeToVisible);
  }

  toggleUserSelectedAttribute(items, scrollRangeToVisible, completedCallback) {
    if (scrollRangeToVisible == null) { scrollRangeToVisible = true; }
    if (items == null) { items = this.selection.displayedSelectedItems; }
    return this.getItemAttributesFromUser('Tag With', attributeNames => {
      if (attributeNames) {
        let attributes, each;
        if (this.hasAllAttributes(attributeNames, items)) {
          attributes = {};
          for (each of Array.from(attributeNames)) {
            attributes[each] = null;
          }
          this.setAllAttributes(items, attributes, scrollRangeToVisible);
          return (typeof completedCallback === 'function' ? completedCallback(true) : undefined);
        } else {
          const {
            outline
          } = this;
          outline.beginUndoGrouping();
          const oldCompletedCallback = completedCallback;
          const newCompletedCallback = function(result) {
            outline.endUndoGrouping();
            return (typeof oldCompletedCallback === 'function' ? oldCompletedCallback(result) : undefined);
          };
          const directSetAttributes = [];
          const commandSetAttributes = [];
          for (each of Array.from(attributeNames)) {
            var commandName = `outline-editor:toggle-${each.substring(5)}`; // trim `data-` from front
            if (Birch.commands.hasCommand(this, commandName)) {
              commandSetAttributes.push({
                name: commandName});
            } else {
              directSetAttributes.push(each);
            }
          }
          if (directSetAttributes.length > 0) {
            attributes = {};
            for (each of Array.from(directSetAttributes)) {
              attributes[each] = '';
            }
            this.setAllAttributes(items, attributes, scrollRangeToVisible);
          }
          if (commandSetAttributes.length > 0) {
            return this.performCommands(commandSetAttributes, newCompletedCallback);
          } else {
            return newCompletedCallback(true);
          }
        }
      } else {
        return (typeof completedCallback === 'function' ? completedCallback(false) : undefined);
      }
    });
  }

  /*
  Section: Item Serialization
  */

  // Public: Get item serialization from the given range.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  // - `options` Serialization options as defined in {ItemSerializer}.
  serializeRange(location, length, options) {
    if (options == null) { options = {}; }
    return this.itemBuffer.serializeRange(location, length, options);
  }

  serializeItems(items, options) {
    if (options == null) { options = {}; }
    return this.itemBuffer.serializeItems(items, options);
  }

  deserializeItems(serializedItems, options) {
    if (options == null) { options = {}; }
    return this.itemBuffer.deserializeItems(serializedItems, options); // Backward compatibilty API
  }

  /*
  Section: Editor State Serialization
  */

  invalidateRestorableState() {
    return (this.nativeEditor != null ? this.nativeEditor.invalidateRestorableState() : undefined);
  }

  _outlineWillReload() {
    return this._reloadingSerializedRestorableState = this.serializedRestorableState;
  }

  _outlineDidReload() {
    const state = this._reloadingSerializedRestorableState;
    this._reloadingSerializedRestorableState = null;
    return this.serializedRestorableState = state;
  }

  /*
  Section: Scripting
  */

  evaluateScript(script, options) {
    const result = {'_wrappedValue': null};
    try {
      if (options) {
        options = JSON.parse(options)._wrappedValue;
      }
      const func = eval(`(${script})`);
      const API_VERSION = {major: 0, minor: 9, patch: 0};
      let r = func(this, options);
      if (r === undefined) {
        r = null; // survive JSON round trip
      }
      result._wrappedValue = r;
    } catch (e) {
      result._wrappedValue = `${e.toString()}\n\n${e.stack}\n\n\tUse the Help > SDKRunner to debug`;
    }
    return JSON.stringify(result);
  }

  /*
  Section: Commands
  */

  performCommand(commandName, details, completedCallback) {
    return Birch.commands.dispatch(this, commandName, details, completedCallback);
  }

  performCommands(commands, completedCallback) {
    const next = commands.shift();
    if (next) {
      return this.performCommand(next.name, next.details, () => {
        return this.performCommands(commands, completedCallback);
      });
    } else {
      return (typeof completedCallback === 'function' ? completedCallback() : undefined);
    }
  }

  validateCommandMenuItem(commandName, menuItem) {
    switch (commandName) {
      case 'outline-editor:undo':
        return this.outline.undoManager.canUndo();
      case 'outline-editor:redo':
        return this.outline.undoManager.canRedo();
    }
  }

  insertTab(e) {
    const {
      selection
    } = this;
    return this.replaceRangeWithString(selection.location, selection.length, '\t');
  }

  insertBacktab(e) {}

  backspace(e) {
    const {
      selection
    } = this;
    const deleteRange = {location: selection.location, length: selection.length};
    if ((deleteRange.length === 0) && (deleteRange.location > 0)) {
      deleteRange.location--;
      deleteRange.length = 1;
    }
    return this.replaceRangeWithString(deleteRange.location, deleteRange.length, '');
  }

  undo() {
    return this.outline.undoManager.undo();
  }

  redo() {
    return this.outline.undoManager.redo();
  }

  /*
  Section: Delegate
  */

  clickedOnItemLink(item, link) {
    if (link === 'button://toggledone') {
      let value;
      if (Birch.preferences.get('BIncludeDateWhenTaggingDone')) {
        value = moment().format('YYYY-MM-DD');
      }
      this.toggleAttribute('data-done', value, [item], false);
      return true;
    } else if (link.indexOf('filter://') === 0) {
      this.itemPathFilter = link.substring(9);
      return true;
    } else {
      return false;
    }
  }

  /*
  Section: Guides and Gaps (Helpers for Drawing)
  */

  getGuideRangesForVisibleRange(location, length) {
    const itemSpansInRange = this.itemBuffer.getSpansInRange(location, length, true);
    const {
      hoistedItem
    } = this;
    const ancestors = new Set();
    ancestors.add(hoistedItem);
    const guideRanges = [];

    for (var eachSpan of Array.from(itemSpansInRange)) {
      var {
        item
      } = eachSpan;
      var ancestor = item;
      while (!ancestors.has(ancestor)) {
        var ancestorSpan = this.itemBuffer.getItemSpanForItem(ancestor);
        var lastDisplayedSpan = this.itemBuffer.getItemSpanForItem(this.getLastDisplayedDescendantOrSelf(ancestor));
        if (ancestorSpan && (ancestorSpan !== lastDisplayedSpan)) {
          location = ancestorSpan.getLocation();
          var end = lastDisplayedSpan.getEnd();
          guideRanges.push(location);
          guideRanges.push(end - location);
        }
        ancestors.add(ancestor);
        ancestor = ancestor.parent;
      }
    }
    return guideRanges;
  }

  getGapLocationsForVisibleRange(location, length) {
    const itemSpansInRange = this.itemBuffer.getSpansInRange(location, length, true);
    const {
      selection
    } = this;
    const {
      selectedItems
    } = selection;
    const selectionStart = selection.start;
    const selectionEnd = selection.end;
    const gapLocations = [];

    for (let index = 0; index < itemSpansInRange.length; index++) {
      var eachSpan = itemSpansInRange[index];
      var eachItem = eachSpan.item;
      var nextItemInBuffer = __guard__(itemSpansInRange[index + 1], x => x.item);
      if (nextItemInBuffer || eachItem.firstChild) {
        var nextItem;
        if ((nextItem = eachItem.nextItem) && (nextItem !== nextItemInBuffer)) {
          // Now we know there is a gap. Next question... is that gap ever
          // selectable. And if it is selectable at what indentation level
          // should the gap be drawn?
          if (this.getDisplayedAncestor(nextItem) != null) {
            var eachGapItem = eachItem.nextItem;
            var gapItemLocation = eachSpan.getLocation();
            var gapItemEnd = gapItemLocation + eachItem.bodyString.length;
            var gapSelected = 0;

            if ((gapItemEnd >= selectionStart) && (gapItemEnd < selectionEnd)) {
              if (selectedItems.includes(nextItem)) {
                gapSelected = 1;
              }
            }
            gapLocations.push(gapItemLocation, gapSelected);
          }
        }
      }
    }

    return gapLocations;
  }
}
OutlineEditor.initClass();

export { OutlineEditor };

function __guard__(value, transform) {
  return (typeof value !== 'undefined' && value !== null) ? transform(value) : undefined;
}