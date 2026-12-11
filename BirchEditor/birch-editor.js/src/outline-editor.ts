import { Outline } from 'birch-outline/outline';
import { Item } from 'birch-outline/item';
import { AttributedString } from 'birch-outline/attributed-string';
import { DateTime } from 'birch-outline/date-time';
import { ItemPath } from 'birch-outline/item-path';
import type { ItemPathHighlightTerms } from 'birch-outline/item-path';
import { ItemSerializer } from 'birch-outline/item-serializer';
import shortid from 'birch-outline/shortid';
import { assert } from 'birch-outline/util';
import type { Range } from 'birch-outline/types';
import type { SerializationOptions } from 'birch-outline/types';
import { RunSpan } from 'birch-outline/run-buffer/run-span';
import { scriptResultToJSON } from 'birch-outline/automation/outline-methods';
import { Emitter, CompositeDisposable, Disposable } from 'event-kit';
import { OutlineEditorNative } from './outline-editor-native';
import { StyleSheet } from './style-sheet';
import type { ComputedStyle } from './types';
import { ItemBuffer } from './item-buffer';
import type { ItemBufferState, ItemExpandedState } from './item-buffer';
import type { ItemSpan } from './item-buffer/item-span';
import { Selection } from './selection';
import moment from 'moment';
import Birch from './birch';
import './outline-editor-commands';

// The style elements the editor feeds to StyleSheet: StyledElement-shaped,
// plus the computedStyle memo the styleSheet setter clears and the item the
// item element currently represents.
interface EditorStyleElement {
  parentNode: EditorStyleElement | null;
  computedStyleKeyPath: string | null;
  computedStyle?: ComputedStyle | null;
  tagName: string;
  attributes: Record<string, unknown>;
  item?: Item | null;
}

// moveSelectionToItems and moveBranches accept a real Selection, a plain
// {startItem}/{start} literal, or a head item — resolved by duck-typing at
// runtime exactly as the CoffeeScript did.
export interface SelectionLike {
  startItem?: Item | null;
  startOffset?: number | null;
  endItem?: Item | null;
  endOffset?: number | null;
  headItem?: Item | null;
  headOffset?: number | null;
  anchorItem?: Item | null;
  anchorOffset?: number | null;
  start?: number | null;
  end?: number | null;
  prepareForMove?(): void;
  restoreAfterMove?(): void;
}

// Selection commands implemented only by the Swift-side native editor; the
// JS OutlineEditorNative stand-in doesn't stub them.
interface NativeSelectionCommands {
  selectWord(): void;
  selectSentence(): void;
  expandSelection(): void;
  contractSelection(): void;
}

interface RestorableState {
  hoistedItem?: Item | null;
  focusedItem?: Item | null;
  itemPathFilter?: string | null;
  collapsedItems?: Item[];
  displayedItems?: Item[];
}

// Public: Maps an {Outline} into an editable text buffer.
//
// The outline editor maintains the hoisted item, folded items, filter path,
// and selected items. It uses this state to determine which items are
// displayed and selected in the text buffer.
class OutlineEditor {
  /*
  Section: Finding Outline Editors
  */

  static outlineEditors: OutlineEditor[] = [];

  id: string;
  nativeEditor: OutlineEditorNative;
  emitter: Emitter;
  isUpdatingNativeBuffer: number;
  isUpdatingItemBuffer: number;
  subscriptions: CompositeDisposable;
  itemBuffer: ItemBuffer;
  styleSheetComputedStyleCache: Record<string, ComputedStyle>;
  maintainScrollPointCount: number;
  maintainScrollPointData: { scrollPoint: { x: number; y: number }; characterIndex: number; characterIndexOffset: number } | null = null;
  editorStyleElement: EditorStyleElement;
  itemStyleElement: EditorStyleElement;
  runStyleElement: EditorStyleElement;
  destroyed?: boolean;
  _mouseOverItem: Item | null = null;
  _mouseOverItemHandle: Item | null = null;
  _styleSheet: StyleSheet | null = null;
  _typingAttributes: Record<string, unknown> | null = null;
  _filterHighlightTerms: { filter: string; terms: ItemPathHighlightTerms | null } | null = null;
  _reloadingSerializedRestorableState: string | null = null;
  _findItems: Item[] = [];
  _findStarts: number[] = [];
  _findIndexes: Map<Item, number> = new Map();
  // Selections hidden by a run of fold commands, and the selected range the
  // run ended with. See `foldCommand`.
  _foldRun: { stack: Selection[]; range: Range } | null = null;

  /*
  Section: Outline
  */

  // Public: {Outline} that is edited.
  get outline(): Outline {
    return this.itemBuffer.outline;
  }

  // Public: Root of all items displayed in the text buffer.
  get hoistedItem(): Item {
    return this.itemBuffer.hoistedItem;
  }
  set hoistedItem(item: Item | null | undefined) {
    this.editorState = {hoistedItem: item};
  }

  // Public: Focused item in the text buffer. Similar to {::hoistedItem}, but
  // the hoisted item is never displayed in the text buffer, while
  // {::focusedItem} is displayed (and temporarily expanded) to show any
  // children.
  get focusedItem(): Item | null | undefined {
    return this.itemBuffer.focusedItem;
  }
  set focusedItem(item: Item | null | undefined) {
    this.editorState = {focusedItem: item};
  }

  // Public: Item path formatted {String}. When set only matching items display in the text buffer.
  get itemPathFilter(): string {
    return this.itemBuffer.itemPathFilter;
  }
  set itemPathFilter(itemPathFilter: string | null | undefined) {
    this.editorState = {itemPathFilter};
  }

  get editorState(): ItemBufferState {
    return this.itemBuffer.bufferState;
  }
  set editorState(editorState: ItemBufferState) {
    // NOTE: Preserved from the original — this reads the OLD itemPathFilter
    // (the new state hasn't been assigned yet) and sets searching='true'
    // when there was no previous filter.
    if (this.itemPathFilter) {
      this.editorStyleElement.attributes['searching'] = null;
    } else {
      this.editorStyleElement.attributes['searching'] = 'true';
    }
    this._foldRun = null;
    this.maintainScrollPoint(() => {
      this.itemBuffer.bufferState = editorState;
    });
    this.moveSelectionToRange(0, 0);
    this.scrollRangeToVisible();
  }

  // Public: {Array} of visible {Item}s in editor (readonly).
  get displayedItems(): Item[] {
    return this.itemBuffer.displayedItems;
  }

  // Public: First displayed {Item} in editor (readonly).
  get firstDisplayedItem(): Item | null | undefined {
    return this.itemBuffer.firstDisplayedItem;
  }

  // Public: Last displayed {Item} in editor (readonly).
  get lastDisplayedItem(): Item | null | undefined {
    return this.itemBuffer.lastDisplayedItem;
  }

  get numberOfDisplayedItems(): number {
    return this.itemBuffer.getLineCount();
  }

  get heightOfDisplayedItems(): number {
    return this.itemBuffer.getHeight();
  }

  get mouseOverItem(): Item | null {
    return this._mouseOverItem;
  }
  set mouseOverItem(newItem: Item | null) {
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
    if (this.nativeEditor != null) { this.nativeEditor.endEditing(); }
  }

  get mouseOverItemHandle(): Item | null {
    return this._mouseOverItemHandle;
  }
  set mouseOverItemHandle(newItem: Item | null) {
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
    if (this.nativeEditor != null) { this.nativeEditor.endEditing(); }
  }

  get styleSheet(): StyleSheet {
    return this._styleSheet!;
  }
  set styleSheet(newStyleSheet: StyleSheet | null | undefined) {
    if (this._styleSheet !== newStyleSheet) {
      this._styleSheet = newStyleSheet != null ? newStyleSheet : new StyleSheet();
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
      if (this.nativeEditor != null) { this.nativeEditor.endEditing(); }
    }
  }

  /*
  Section: Text Buffer
  */

  // Public: Read-only text buffer {Number} length.
  get textLength(): number {
    return (this.itemBuffer != null ? this.itemBuffer.getLength() : undefined) ?? 0;
  }

  /*
  Section: Selection
  */

  // Public: Read-only {Selection} snapshot.
  get selection(): Selection {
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
    //atom.views.getView(@).focus()

  /*
  Section: Scrolling
  */

  // Public: Scroll point {Object} with keys:
  //
  // - `x` {Number} x posisition.
  // - `y` {Number} y posisition.
  get scrollPoint(): { x: number; y: number } {
    return this.nativeEditor.scrollPoint;
  }
  set scrollPoint(scrollPoint: { x: number; y: number }) {
    if (!this.maintainScrollPointCount) {
      this.nativeEditor.scrollPoint = scrollPoint;
    }
  }

  /*
  Section: Formatting
  */

  get typingAttributes(): Record<string, unknown> {
    if (!this._typingAttributes) {
      const {
        selection
      } = this;
      const {
        startItem
      } = selection;
      let formattingOffset = selection.startOffset!;
      if (!selection.isCollapsed) {
        formattingOffset += 1;
      }
      if (formattingOffset > 0) {
        this._typingAttributes = startItem!.getBodyAttributesAtIndex(formattingOffset - 1);
      } else {
        this._typingAttributes = startItem!.getBodyAttributesAtIndex(formattingOffset);
      }
    }
    return this._typingAttributes;
  }
  set typingAttributes(typingAttributes: Record<string, unknown> | null) {
    if (typingAttributes != null) {
      this._typingAttributes = Object.assign({}, typingAttributes);
    } else {
      this._typingAttributes = null;
    }
  }

  // Swift-facing alias for serializeRange (kept as a delegating method; the
  // original aliased the prototype function object directly).
  getSerializedItemsInRange(location: number, length: number, options?: SerializationOptions): string {
    return this.serializeRange(location, length, options);
  }

  get restorableState(): RestorableState {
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
  }
  set restorableState(state: RestorableState) {
    this.maintainScrollPoint(() => {
      if (state.collapsedItems) {
        this.itemBuffer.updateIndex(() => {
          this.setCollapsed(state.collapsedItems!);
        });
      }
      this.editorState = {
        hoistedItem: state.hoistedItem != null ? state.hoistedItem : this.outline.root,
        focusedItem: state.focusedItem,
        itemPathFilter: state.itemPathFilter != null ? state.itemPathFilter : '',
        displayedItems: state.displayedItems
      };
    });
  }

  get serializedRestorableState(): string {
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
  }
  set serializedRestorableState(jsonState: string | null) {
    if (this._reloadingSerializedRestorableState) {
      return;
    }

    const state = JSON.parse(jsonState!);
    if (state) {
      const {
        outline
      } = this;

      const collapsedItems = [];
      const collapsedItemIDs = state.collapsedItemIDs;
      if (collapsedItemIDs) {
        for (const eachID of collapsedItemIDs) {
          const eachItem = outline.getItemForBranchContentID(eachID);
          if (eachItem) {
            collapsedItems.push(eachItem);
          }
        }
      }

      this.restorableState = {
        hoistedItem: outline.getItemForBranchContentID(state.hoistedID),
        focusedItem: outline.getItemForBranchContentID(state.focusedID),
        collapsedItems,
        itemPathFilter: state.itemPathFilter
      };
    }
  }

  /*
  Section: Construction
  */

  constructor(outline: Outline, styleSheet?: StyleSheet | null, nativeEditor?: OutlineEditorNative | null) {
    if (styleSheet == null) { styleSheet = new StyleSheet(); }
    this.styleSheet = styleSheet;
    this.nativeEditor = nativeEditor!;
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

    this.subscriptions.add(outline.onDidChange(() => {
      this._foldRun = null;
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

    this.subscriptions.add(undoManager.onWillUndo(() => {
      undoManager.setUndoGroupMetadata(`${this.id}redoSelection`, this.selection);
      this._beginMaintainScrollPoint();
    })
    );

    this.subscriptions.add(undoManager.onDidUndo(undoGroupMetadata => {
      this.forceSelectionDisplayed((undoGroupMetadata != null ? undoGroupMetadata[`${this.id}undoSelection`] : undefined) as SelectionLike | undefined);
      this._endMaintainScrollPoint();
      this.scrollRangeToVisible();
    })
    );

    this.subscriptions.add(undoManager.onDidOpenUndoGroup(() => {
      if (!undoManager.isUndoing && !undoManager.isRedoing) {
        return undoManager.setUndoGroupMetadata(`${this.id}undoSelection`, this.selection);
      }
    })
    );

    this.subscriptions.add(undoManager.onWillRedo(() => {
      this._beginMaintainScrollPoint();
    })
    );

    this.subscriptions.add(undoManager.onDidRedo(undoGroupMetadata => {
      this.forceSelectionDisplayed((undoGroupMetadata != null ? undoGroupMetadata[`${this.id}redoSelection`] : undefined) as SelectionLike | undefined);
      this._endMaintainScrollPoint();
      this.scrollRangeToVisible();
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

  destroy(): void {
    if (!this.destroyed) {
      this.itemBuffer.destroy();
      this.subscriptions.dispose();
      this.emitter.emit('did-destroy');
      this.destroyed = true;
    }
  }

  // Public: Retrieves all open {OutlineEditor}s.
  //
  // Returns an {Array} of {OutlineEditor}s.
  static getOutlineEditors(): OutlineEditor[] {
    return this.outlineEditors.slice();
  }

  // API backward, compatibility, replaced by getOutlineEditorsForOutline
  static getOutlineEditorForOutline(outline: Outline): OutlineEditor[] {
    const outlineEditors = [];
    for (const each of this.outlineEditors) {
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
  static getOutlineEditorsForOutline(outline: Outline): OutlineEditor[] {
    const outlineEditors = [];
    for (const each of this.outlineEditors) {
      if (each.outline === outline) {
        outlineEditors.push(each);
      }
    }
    return outlineEditors;
  }

  static addOutlineEditor(outlineEditor: OutlineEditor): OutlineEditor {
    return this.addOutlineEditorAtIndex(outlineEditor, this.outlineEditors.length);
  }

  static addOutlineEditorAtIndex(outlineEditor: OutlineEditor, index: number): OutlineEditor {
    this.outlineEditors.splice(index, 0, outlineEditor);
    outlineEditor.onDidDestroy(() => {
      return this.removeOutlineEditor(outlineEditor);
    });
    return outlineEditor;
  }

  static removeOutlineEditor(outlineEditor: OutlineEditor): void {
    const index = this.outlineEditors.indexOf(outlineEditor);
    if (index !== -1) { return this.removeOutlineEditorAtIndex(index); }
  }

  static removeOutlineEditorAtIndex(index: number): void {
    const [outlineEditor] = Array.from(this.outlineEditors.splice(index, 1));
    return (outlineEditor != null ? outlineEditor.destroy() : undefined);
  }

  /*
  Section: Events
  */

  onDidChangeSelection(callback: (selection: Selection) => void): Disposable {
    return this.emitter.on('did-change-selection', callback);
  }

  onDidChangeHoistedItem(callback: (item: Item | null | undefined) => void): Disposable {
    return this.itemBuffer.onDidChangeHoistedItem(callback);
  }

  onDidChangeFocusedItem(callback: (item: Item | null | undefined) => void): Disposable {
    return this.itemBuffer.onDidChangeFocusedItem(callback);
  }

  onDidChangeItemPathFilter(callback: (itemPathFilter: string | null | undefined) => void): Disposable {
    return this.itemBuffer.onDidChangeItemPathFilter(callback);
  }

  onDidDestroy(callback: () => void): Disposable {
    return this.emitter.on('did-destroy', callback);
  }

  /*
  Section: State
  */

  hoist(item?: Item | null): void {
    this.hoistedItem = item != null ? item : this.selection.startItem;
  }

  unhoist(): void {
    this.hoistedItem = this.outline.root;
  }

  focusIn(item?: Item | null): void {
    item = item != null ? item : this.selection.startItem;
    if ((this.focusedItem === item) && item!.hasChildren) {
      this.hoistedItem = item;
    } else {
      this.focusedItem = item != null ? item : this.selection.startItem;
    }
  }

  focusOut(): void {
    let newFocusItem: Item | null | undefined;
    const {
      selection
    } = this;
    const {
      focusedItem
    } = this;
    let startItem: Item | null | undefined = selection.startItem;
    let scrollDocumentY = this.scrollPoint.y;
    let selectedDocumentY = this.getRectForRange(selection.location!, 1).y;
    const selectedWindowY = selectedDocumentY - scrollDocumentY;

    if (focusedItem) {
      newFocusItem = focusedItem.parent;
    } else {
      newFocusItem = this.hoistedItem;
    }

    if (newFocusItem!.isOutlineRoot) {
      this.hoistedItem = newFocusItem;
    } else {
      this.focusedItem = newFocusItem;
    }

    startItem = this.getDisplayedSelfOrAncestor(startItem);
    this.moveSelectionToItems(startItem);
    scrollDocumentY = this.scrollPoint.y;
    selectedDocumentY = this.getRectForRange(this.selection.location!, 1).y;
    const newSelectedWindowY = selectedDocumentY - scrollDocumentY;
    this.scrollBy(0, newSelectedWindowY - selectedWindowY);
  }

  refreshFilter(): void {
    const {
      selection
    } = this;
    selection.prepareForMove();
    this.maintainScrollPoint(() => {
      // Reassigning bufferState to itself re-runs the item-path filter — the
      // setter rebuilds the displayed-items index.
      // eslint-disable-next-line no-self-assign
      this.itemBuffer.bufferState = this.itemBuffer.bufferState;
    });
    selection.restoreAfterMove();
    this.moveSelectionToItems(selection);
    this.scrollRangeToVisible();
  }

  revealItem(): void {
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
    this.scrollRangeToVisible();
  }

  /*
  Section: Folding Items
  */

  // Runs a selection-based fold command. A command that hides the selection
  // saves it and moves it to the end of its visible ancestor; a later command
  // that shows saved selections again restores the deepest one. Any other
  // fold, edit, selection change, hoist or filter ends the run.
  foldCommand(body: () => void): void {
    const run = this._foldRun;
    const range = this.nativeEditor.selectedRange;
    const stack = run && run.range.location === range.location && run.range.length === range.length ? [...run.stack] : [];
    const before = this.selection;

    body();

    let restore: Selection | undefined;
    while (stack.length && this.isSelectionDisplayed(stack[stack.length - 1])) {
      restore = stack.pop();
    }
    if (restore) {
      this.moveSelectionToItems(restore);
      this.scrollRangeToVisible();
    } else if (!this.isSelectionDisplayed(before)) {
      stack.push(before);
      const ancestor = this.getDisplayedAncestor(before.startItem);
      if (ancestor) {
        this.moveSelectionToItems(ancestor, -1);
      }
      this.scrollRangeToVisible();
    }
    const { location, length } = this.nativeEditor.selectedRange;
    this._foldRun = { stack, range: { location, length } };
  }

  isSelectionDisplayed(selection: Selection): boolean {
    return [selection.startItem, selection.endItem].every(each => each == null || (each.isInOutline && this.isDisplayed(each)));
  }

  // Public: Toggle folding status of current selection.
  fold(items?: Item | Item[] | null, completely?: boolean, allowCollapseAncestor?: boolean): void {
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
        this.collapse(parentBranches, completely);
      } else {
        this.expand(parentBranches, completely);
      }
    } else if (allowCollapseAncestor) {
      this.collapse(items, completely, true);
    }
  }

  expand(items?: Item | Item[] | null, completely?: boolean): void {
    let each;
    if (completely == null) { completely = false; }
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
      const ancestor = this.getDisplayedAncestor(items[0]);
      if (ancestor) {
        parentBranches = [ancestor];
      }
    }

    if (completely) {
      this.setExpandedState(parentBranches, true, true);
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
        this.setExpandedState(expandableParentBranches, true);
      }
    }
  }

  // Collapse the given items, or the selected ones. With nothing under them to
  // collapse, `climb` (default: when no items are given) collapses their parents.
  collapse(items?: Item | Item[] | null, completely?: boolean, climb?: boolean): boolean {
    if (completely == null) { completely = false; }
    if (climb == null) { climb = items == null; }
    if (items == null) { items = this.selection.displayedSelectedItems; }
    if (!Array.isArray(items)) {
      items = [items];
    }

    const branches = Item.getCommonAncestors(items);
    if (this.collapseBranches(branches.filter(each => each.hasChildren), completely)) {
      return true;
    }
    if (climb) {
      const parents: Item[] = [];
      for (const each of branches) {
        const parent = this.getDisplayedAncestor(each);
        if (parent && parent !== this.focusedItem) {
          parents.push(parent);
        }
      }
      return this.collapseBranches(Item.getCommonAncestors(parents), completely);
    }
    return false;
  }

  collapseBranches(branches: Item[], completely: boolean): boolean {
    if (completely) {
      return this.setExpandedState(branches, false, true);
    }
    const collapsable = branches.filter(each => !this.isCollapsed(each));
    return collapsable.length > 0 && this.setExpandedState(collapsable, false);
  }

  increaseExpansionLevel() {
    return this.setExpansionLevel(this.getExpansionLevel() + 1);
  }

  decreaseExpansionLevel() {
    return this.setExpansionLevel(this.getExpansionLevel() - 1);
  }

  getExpansionLevel(): number {
    let maxCollapsedDepth = Number.MAX_VALUE;
    let maxItemDepth = 0;

    this.itemBuffer.iterateLines(0, this.itemBuffer.getLineCount(), line => {
      const { item } = line as ItemSpan;
      const { depth } = item;
      maxItemDepth = Math.max(depth, maxItemDepth);
      if (item.hasChildren && !this.isExpanded(item)) {
        maxCollapsedDepth = Math.max(depth, maxCollapsedDepth);
      }
    });

    if (maxCollapsedDepth === Number.MAX_VALUE) {
      return maxItemDepth;
    } else {
      return maxCollapsedDepth;
    }
  }

  setExpansionLevel(level: number): void {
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
  isExpanded(item: Item | null | undefined): boolean {
    return this.itemBuffer.isExpanded(item);
  }

  // Public: Return true of the given item has some of its children visible and
  // others hidden.
  //
  // - `item` {Item} to check.
  isFiltered(item: Item | null | undefined): boolean {
    return this.itemBuffer.isFiltered(item);
  }

  // Public: Return true of the given item is collapsed.
  //
  // - `item` {Item} to check.
  isCollapsed(item: Item | null | undefined): boolean {
    return this.itemBuffer.isCollapsed(item);
  }

  isExplicitlyCollapsed(item: Item): boolean {
    return this.itemBuffer.isExplicitlyCollapsed(item);
  }

  getItemExpandedState(item: Item | null | undefined): ItemExpandedState | undefined {
    return this.itemBuffer.getItemExpandedState(item);
  }

  // Public: Expand the given item(s).
  //
  // - `items` {Item} or {Array} of items to expand.
  setExpanded(items?: Item | Item[] | null): void {
    this.setExpandedState(items, true);
  }

  // Public: Collapse the given item(s).
  //
  // - `items` {Item} or {Array} of items to collapse.
  setCollapsed(items?: Item | Item[] | null): void {
    this.setExpandedState(items, false);
  }

  // Returns true when any item's expanded state changed.
  setExpandedState(items: Item | Item[] | null | undefined, expand: boolean, completely?: boolean): boolean {
    if (completely == null) { completely = false; }
    const {
      selection
    } = this;
    if (items == null) { items = selection.displayedSelectedItems; }
    let itemArray: Item[] = Array.isArray(items) ? items : [items];

    if (completely) {
      itemArray = Item.getCommonAncestors(itemArray).flatMap(each => each.branchItems);
    }

    this._foldRun = null;
    let changed = false;
    this.maintainScrollPoint(() => {
      changed = this.itemBuffer.setExpandedState(itemArray, expand, completely);
    });

    if (!this.itemBuffer.isChanging) {
      this.moveSelectionToItems(selection);
    }
    return changed;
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
  isDisplayed(item: Item | null | undefined): boolean {
    return this.itemBuffer.isDisplayed(item);
  }

  // Public: Force the given {Item} to display in the editor's text buffer,
  // expanding ancestors, removing filters, and unhoisting items as needed.
  //
  // - `item` {Item} to make displayed.
  // - `showAncestors` (optional) {Boolean} defaults to false.
  forceDisplayed(item: Item | Item[] | null | undefined, showAncestors?: boolean): void {
    if (showAncestors == null) { showAncestors = false; }
    return this.itemBuffer.forceDisplayed(item!, showAncestors);
  }

  // Public: Remove the given {Item}(s) from display in the editor's text
  // buffer, leaving all other items in place.
  //
  // - `item` {Item}(s) to hide.
  // - `hideDescendants` (optional) {Boolean} defaults to false.
  forceHidden(items: Item | Item[] | null | undefined, hideDescendants?: boolean): void {
    if (hideDescendants == null) { hideDescendants = false; }
    return this.itemBuffer.forceHidden(items!, hideDescendants);
  }

  forceSelectionDisplayed(selection?: SelectionLike | null): void {
    if (selection != null ? selection.startItem : undefined) {
      this.forceDisplayed(selection!.startItem);
      this.forceDisplayed(selection!.endItem);
      return this.moveSelectionToItems(
        selection!.startItem,
        selection!.startOffset,
        selection!.endItem,
        selection!.endOffset);
    } else {
      return this.moveSelectionToRange(0, 0);
    }
  }

  getDisplayedItemAtIndex(index: number): Item {
    return (this.itemBuffer.getLine(index) as ItemSpan).item;
  }

  getDisplayedItemYOffsetAtIndex(index: number): number {
    return this.itemBuffer.getLine(index)!.getYOffset();
  }

  getDisplayedItemIndexAtYOffset(yOffset: number): number {
    return this.itemBuffer.getSpanInfoAtYOffset(yOffset)!.spanIndex;
  }

  setDisplayedItemHeightAtIndex(height: number, index: number): void {
    this.itemBuffer.getLine(index)!.setHeight(height);
  }

  // Public: Returns next displayed {Item} relative to given item.
  //
  // - `item` {Item}
  getNextDisplayedItem(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getNextDisplayedItem(item);
  }

  // Public: Returns previous displayed {Item} relative to given item.
  //
  // - `item` {Item}
  getPreviousDisplayedItem(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getPreviousDisplayedItem(item);
  }

  getDisplayedAncestor(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getDisplayedAncestor(item);
  }

  getDisplayedSelfOrAncestor(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getDisplayedSelfOrAncestor(item);
  }

  getPreviousDisplayedSibling(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getPreviousDisplayedSibling(item);
  }

  getNextDisplayedSibling(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getNextDisplayedSibling(item);
  }

  getFirstDisplayedDescendant(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getFirstDisplayedDescendant(item);
  }

  getLastDisplayedDescendant(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getLastDisplayedDescendant(item);
  }

  getFirstDisplayedDescendantOrSelf(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getFirstDisplayedDescendantOrSelf(item);
  }

  getLastDisplayedDescendantOrSelf(item: Item | null | undefined): Item | null | undefined {
    return this.itemBuffer.getLastDisplayedDescendantOrSelf(item);
  }

  getDisplayedBodyCharacterRange(item: Item | null | undefined): Range | null {
    return this.itemBuffer.getDisplayedBodyCharacterRange(item);
  }

  getDisplayedBranchCharacterRange(item: Item | null | undefined): Range | null {
    return this.itemBuffer.getDisplayedBranchCharacterRange(item);
  }

  invalidateItem(item: Item, range?: Range | null): void {
    if (!range) {
      range = this.getDisplayedBodyCharacterRange(item);
      if (range) {
        range.length += 1; // Extend to include newline
        return this.invalidateRange(range);
      }
    }
  }

  invalidateRange(range: Range): void {
    return (this.nativeEditor != null ? this.nativeEditor.invalidateRange(range) : undefined);
  }

  /*
  Section: Find
  */

  // Public: Text of every item in the focused branch, folded or not, one
  // line per item. Also rebuilds the index the other find methods use.
  getFindString(): string {
    const items = this.focusedItem ? this.focusedItem.branchItems : this.hoistedItem.descendants;
    const starts: number[] = [];
    const indexes = new Map<Item, number>();
    const lines: string[] = [];
    let location = 0;
    items.forEach((each, index) => {
      const body = each.bodyString;
      starts.push(location);
      indexes.set(each, index);
      lines.push(body);
      location += body.length + 1;
    });
    this._findItems = items;
    this._findStarts = starts;
    this._findIndexes = indexes;
    return lines.length ? lines.join('\n') + '\n' : '';
  }

  // Public: Translate a text buffer location to a find string location.
  getFindLocationForDisplayedLocation(location: number): number {
    const { item, offset } = this.getItemOffsetForLocation(location);
    const index = item ? this._findIndexes.get(item) : undefined;
    return index === undefined ? 0 : this._findStarts[index] + (offset ?? 0);
  }

  // Public: Translate a find string location to a text buffer location, or
  // -1 when that item isn't displayed.
  getDisplayedLocationForFindLocation(location: number): number {
    const itemOffset = this._getFindItemOffset(location);
    if (!itemOffset || !this.isDisplayed(itemOffset.item)) {
      return -1;
    }
    return this.getLocationForItemOffset(itemOffset.item, itemOffset.offset);
  }

  // Public: Select a find string range, expanding collapsed ancestors to
  // reveal it.
  selectFindRange(location: number, length: number): void {
    const start = this._getFindItemOffset(location);
    const end = this._getFindItemOffset(location + length);
    if (!start || !end) {
      return;
    }
    this._revealFindItem(start.item);
    this._revealFindItem(end.item);
    this.moveSelectionToItems(end.item, end.offset, start.item, start.offset);
    this.scrollRangeToVisible();
  }

  // Public: Replace a find string range. Edits within one item go straight
  // to the item so folded items stay folded.
  replaceFindRange(location: number, length: number, string: string): void {
    const start = this._getFindItemOffset(location);
    const end = this._getFindItemOffset(location + length);
    if (!start || !end) {
      return;
    }
    if ((start.item === end.item) && (end.offset <= start.item.bodyString.length) && !string.includes('\n')) {
      start.item.replaceBodyRange(start.offset, length, string);
    } else {
      this._revealFindItem(start.item);
      this._revealFindItem(end.item);
      const displayedStart = this.getLocationForItemOffset(start.item, start.offset);
      const displayedEnd = this.getLocationForItemOffset(end.item, end.offset);
      this.replaceRangeWithString(displayedStart, displayedEnd - displayedStart, string);
    }
  }

  _getFindItemOffset(location: number): { item: Item; offset: number } | null {
    const starts = this._findStarts;
    if (!starts.length) {
      return null;
    }
    let low = 0;
    let high = starts.length - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (starts[mid] <= location) {
        low = mid;
      } else {
        high = mid - 1;
      }
    }
    const item = this._findItems[low];
    return { item, offset: Math.min(Math.max(location - starts[low], 0), item.bodyString.length + 1) };
  }

  _revealFindItem(item: Item): void {
    if (this.isDisplayed(item)) {
      return;
    }
    // Hidden ancestors plus the deepest displayed one.
    const ancestors: Item[] = [];
    let each = item.parent;
    while (each && (each !== this.hoistedItem)) {
      ancestors.push(each);
      if (this.isDisplayed(each)) {
        break;
      }
      each = each.parent;
    }
    if (ancestors.length) {
      this.setExpanded(ancestors);
    }
    // A filter can hide a top level ancestor, which expanding can't reveal.
    if (!this.isDisplayed(item)) {
      this.forceDisplayed(item, true);
    }
  }

  /*
  Section: Computed Styles
  */

  getComputedStyle(): ComputedStyle {
    return this.styleSheet.getComputedStyleForElement(this.editorStyleElement, this.styleSheetComputedStyleCache);
  }

  getComputedStyleKeyPathForItem(item: Item): string | null {
    const attributes: Record<string, unknown> = Object.assign({}, item.attributes != null ? item.attributes : {});
    attributes['depth'] = item.depth;
    attributes['focusDepth'] = item.depth - (this.focusedItem?.depth ?? 0);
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
    attributes[this.getItemExpandedState(item)!] = 'true';
    if (attributes['leaf'] && (item.bodyString.length === 0)) {
      attributes['empty'] = 'true';
    }

    this.itemStyleElement.attributes = attributes;
    this.itemStyleElement.item = item;
    this.itemStyleElement.computedStyleKeyPath = null;
    return this.styleSheet.getComputedStyleKeyPathForElement(this.itemStyleElement, this.styleSheetComputedStyleCache);
  }

  getComputedStyleKeyPathForItemRun(item: Item, run: RunSpan): string | null {
    assert(this.itemStyleElement.item === item);
    this.runStyleElement.attributes = run.attributes != null ? run.attributes : {};
    this.runStyleElement.computedStyleKeyPath = null;
    return this.styleSheet.getComputedStyleKeyPathForElement(this.runStyleElement, this.styleSheetComputedStyleCache);
  }

  getFilterHighlightTerms(): ItemPathHighlightTerms | null {
    const filter = this.itemPathFilter;
    if (this._filterHighlightTerms?.filter !== filter) {
      const types = ItemSerializer.getSerializationsForType(this.outline.type)[0].itemPathTypes;
      this._filterHighlightTerms = { filter, terms: filter ? new ItemPath(filter, { types }).getHighlightTerms() : null };
    }
    return this._filterHighlightTerms.terms;
  }

  // Item body runs, split to add a `filter-match` attribute over text and tags
  // matched by the item path filter. Splits a plain array; cloning the body's
  // run buffer instead is ~3x slower.
  getStyledRunsForItem(item: Item): RunSpan[] {
    const runs = item.bodyHighlightedAttributedString.getRuns();
    const terms = this.getFilterHighlightTerms();
    if (!terms) {
      return runs;
    }

    const ranges: Range[] = [];
    const { bodyString } = item;
    for (const regex of terms.text) {
      regex.lastIndex = 0;
      let match;
      while ((match = regex.exec(bodyString))) {
        if (match[0].length === 0) {
          regex.lastIndex++;
        } else {
          ranges.push({ location: match.index, length: match[0].length });
        }
      }
    }
    if (terms.tags.size > 0) {
      let location = 0;
      for (const run of runs) {
        const length = run.getLength();
        if (terms.tags.has(run.attributes.tag as string)) {
          ranges.push({ location, length });
        }
        location += length;
      }
    }
    if (ranges.length === 0) {
      return runs;
    }

    ranges.sort((a, b) => a.location - b.location);
    const styledRuns: RunSpan[] = [];
    let location = 0;
    let rangeIndex = 0;
    for (const run of (runs.length > 0 ? runs : [new RunSpan(bodyString)])) {
      const runEnd = location + run.getLength();
      while (location < runEnd) {
        while ((rangeIndex < ranges.length) && (ranges[rangeIndex].location + ranges[rangeIndex].length <= location)) {
          rangeIndex++;
        }
        const range = ranges[rangeIndex];
        let end = runEnd;
        let attributes = run.attributes;
        if (range && (range.location < runEnd)) {
          if (range.location > location) {
            end = range.location;
          } else {
            end = Math.min(runEnd, range.location + range.length);
            attributes = { ...attributes, 'filter-match': '' };
          }
        }
        styledRuns.push(new RunSpan(bodyString.substring(location, end), attributes));
        location = end;
      }
    }
    return styledRuns;
  }

  getComputedStyleMetadataForItemIDs(ids: string[]): (string | number | null)[] {
    const hoistedDepth = this.hoistedItem.depth;
    const styles: (string | number | null)[] = [];
    for (const each of this.outline.getItemsForIDs(ids)) {
      styles.push(each.id);
      styles.push(each.getAttribute('data-type') ?? 'notype');
      styles.push(each.depth - hoistedDepth);
      styles.push(this.getComputedStyleKeyPathForItem(each));
      const runs = this.getStyledRunsForItem(each);
      styles.push(runs.length);
      for (const run of runs) {
        styles.push(this.getComputedStyleKeyPathForItemRun(each, run));
        styles.push((run.attributes.link as string | undefined) != null ? (run.attributes.link as string) : '');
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
  getItemOffsetForLocation(location: number): { item: Item | undefined; offset: number | undefined } {
    return this.itemBuffer.getItemOffsetForLocation(location);
  }

  // Public: Translate from item offset to the nearest valid text buffer
  // location.
  //
  // - `item` {Item} to lookup.
  // - `offset` {Number} offset into the items text.
  //
  // Returns text buffer character offset {Number}.
  getLocationForItemOffset(item: Item | null | undefined, offset: number): number {
    return this.itemBuffer.getLocationForItemOffset(item, offset);
  }

  getItemIDsInRange(location: number, length: number): string[] {
    const ids = [];
    const spans = this.itemBuffer.getSpansInRange(location, length, true) as ItemSpan[];
    for (const each of spans) {
      ids.push(each.item.id);
    }
    return ids;
  }

  // Public: Get text in the given range.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  getTextInRange(location: number, length: number): string {
    return this.itemBuffer.substr(location, length);
  }

  insertText(string: string | AttributedString): void {
    const {
      selection
    } = this;
    // The item buffer accepts AttributedString inserts as well as strings.
    return this.replaceRangeWithString(selection.location!, selection.length, string as string);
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
  replaceRangeWithString(location: number, length: number, string: string, fromNativeEditorHack?: boolean): void {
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
        this.isUpdatingItemBuffer--;
      } else {
        this._endMaintainScrollPoint();
        this.moveSelectionToRange(location + string.length);
        this.scrollRangeToVisible();
      }
    }
  }

  // Public: Replace the given range with a items.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  // - `items` {Array} of {Item}s to insert.
  replaceRangeWithItems(location: number, length: number, items: Item[]): void {
    const {
      outline
    } = this;
    const insertAtItemOffset = this.getItemOffsetForLocation(location);
    const insertAtItem = insertAtItemOffset != null ? insertAtItemOffset.item : undefined;
    items = Item.flattenItemHiearchy(items);
    const itemsString = items.map(each => each.bodyString).join('\n');
    const itemSpans = items.map(each => this.itemBuffer.createSpanForItem(each));

    this.maintainScrollPoint(() => {
      this.itemBuffer.updateOutline(() => {
        outline.groupUndoAndChanges(() => {
          if (insertAtItem) {
            for (const each of items) {
              each.indent += (insertAtItem.depth - 1);
            }
          }
          this.itemBuffer.replaceRange(location, length, itemsString, itemSpans);
        });
      });
    });

    this.moveSelectionToRange(location + itemsString.length);
    this.scrollRangeToVisible();
  }

  // Public: Set selection by character locations in text buffer.
  //
  // - `headLocation` Selection focus character {Number} location.
  // - `anchorLocation` (optional) Selection anchor character {Number} location.
  moveSelectionToRange(headLocation: number, anchorLocation?: number | null, _selectionAffinity?: unknown): void {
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
      this.nativeEditor.selectedRange = {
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
  moveSelectionToItems(headItem?: Item | Selection | SelectionLike | null, headOffset?: number | null, anchorItem?: Item | null, anchorOffset?: number | null, _selectionAffinity?: unknown): void {
    let end, start;
    let headItemResolved: Item | null | undefined;
    const selectionLike = headItem as SelectionLike | null | undefined;
    if (((selectionLike != null ? selectionLike.startItem : undefined) != null) || ((selectionLike != null ? selectionLike.start : undefined) != null)) {
      const selection = selectionLike!;
      headItemResolved = selection.headItem;
      headOffset = selection.headOffset;
      anchorItem = selection.anchorItem;
      anchorOffset = selection.anchorOffset;
      if (headItemResolved == null) { headItemResolved = selection.startItem; }
      if (headOffset == null) { headOffset = selection.startOffset; }
      if (anchorItem == null) { anchorItem = selection.endItem; }
      if (anchorOffset == null) { anchorOffset = selection.endOffset; }
      ({ start } = selection);
      ({ end } = selection);
    } else {
      headItemResolved = headItem as Item | null | undefined;
    }

    if (!headItemResolved) {
      this.moveSelectionToRange(start != null ? start : 0, end != null ? end : 0);
      return;
    }

    if (headOffset == null) { headOffset = 0; }
    if (headOffset === -1) {
      headOffset = headItemResolved.bodyString.length;
    }
    if (anchorItem) {
      if (anchorOffset == null) { anchorOffset = 0; }
      if (anchorOffset === -1) {
        anchorOffset = anchorItem.bodyString.length;
      }
    } else {
      anchorItem = headItemResolved;
      anchorOffset = headOffset;
    }

    if ((headItemResolved === anchorItem) && (headOffset === anchorOffset)) {
      headOffset = Math.min(headOffset!, headItemResolved.bodyString.length);
      anchorOffset = Math.min(anchorOffset!, anchorItem.bodyString.length);
    } else {
      headOffset = Math.min(headOffset!, headItemResolved.bodyString.length + 1);
      anchorOffset = Math.min(anchorOffset!, anchorItem.bodyString.length + 1);
    }

    const focusLocation = this.getLocationForItemOffset(headItemResolved, headOffset) ?? 0;
    const anchorLocation = this.getLocationForItemOffset(anchorItem, anchorOffset) ?? focusLocation;

    return this.moveSelectionToRange(focusLocation, anchorLocation);
  }

  selectWord(): void {
    (this.nativeEditor as unknown as NativeSelectionCommands).selectWord();
  }

  selectSentence(): void {
    (this.nativeEditor as unknown as NativeSelectionCommands).selectSentence();
  }

  selectItem(): void {
    return this.moveSelectionToItems(this.selection.selectionByExtendingToItem());
  }

  selectBranch(): void {
    return this.moveSelectionToItems(this.selection.selectionByExtendingToBranch());
  }

  selectAll(): void {
    return this.moveSelectionToRange(0, this.textLength);
  }

  expandSelection(): void {
    (this.nativeEditor as unknown as NativeSelectionCommands).expandSelection();
  }

  contractSelection(): void {
    (this.nativeEditor as unknown as NativeSelectionCommands).contractSelection();
  }

  focus(): void {
    if (this.nativeEditor != null) { this.nativeEditor.focus(); }
  }

  maintainScrollPoint(callback: () => void): void {
    this._beginMaintainScrollPoint();
    callback();
    return this._endMaintainScrollPoint();
  }

  _beginMaintainScrollPoint(): void {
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
    this.maintainScrollPointCount++;
  }

  _endMaintainScrollPoint(): void {
    this.maintainScrollPointCount--;
    if (this.maintainScrollPointCount === 0) {
      const data = this.maintainScrollPointData!;
      const rect = this.getRectForRange(Math.min(data.characterIndex, this.textLength), 1);
      const {
        characterIndexOffset
      } = data;
      this.maintainScrollPointData = null;
      this.scrollPoint = {
        x: rect.x,
        y: rect.y + characterIndexOffset
      };
    }
  }

  // Public: Adjust {::scrollPoint} by the given delta.
  //
  // - `xDelta` {Number} scroll point x delta.
  // - `yDelta` {Number} scroll point y delta.
  scrollBy(xDelta: number, yDelta: number): void {
    const p = this.scrollPoint;
    p.x += xDelta;
    p.y += yDelta;
    this.scrollPoint = p;
  }

  // Public: Scroll the given range to visible in the text buffer.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  scrollRangeToVisible(location?: number | null, length?: number | null): void {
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
      location: location!,
      length: length!
    });
  }

  // Public: Get rectangle for the given character range.
  //
  // - `location` {Number} character location.
  // - `length` {Number} character range length.
  //
  // Returns {Object} with `x`, `y`, `width`, and `height` keys.
  getRectForRange(location: number, length: number): { x: number; y: number; width: number; height: number } {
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
  getCharacterIndexForPoint(x: number, y: number): number {
    return this.nativeEditor.getCharacterIndexForPoint({
      x,
      y
    });
  }

  /*
  Section: Insert
  */

  insertNewline(e?: unknown, autoIndent?: boolean, autoFormat?: boolean): void {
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
        let match: RegExpMatchArray | null | undefined;
        if (!selection.isCollapsed) {
          this.itemBuffer.updateOutline(() => {
            this.itemBuffer.replaceRange(selection.location!, selection.length, '');
          });
          this.moveSelectionToRange(selection.location!);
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

        const startOffset = selection.startOffset!;

        if (autoFormat && Birch.preferences.get('BAutoformatListsAsYouType')) {
          match = startItem.bodyString.match(/(^- )(.*)/);
        }

        const prefix = match?.[1] ?? '';
        const content = match?.[2] ?? startItem.bodyString;
        const lead = prefix.length;

        if ((startOffset <= lead) && (!prefix || content)) {
          this.insertItem('', true, autoIndent);
          return this.moveSelectionToItems(startItem, startOffset);
        } else if ((startOffset === lead) && (prefix && !content)) {
          startItem.bodyString = '';
          return;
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

  insertNewlineWithoutIndent(e?: unknown): void {
    return this.insertNewline(e, false, false);
  }

  insertNewlineAbove() {
    return this.insertItem('', true);
  }

  insertNewlineBelow() {
    return this.insertItem('');
  }

  insertItem(text?: string | AttributedString | null, above?: boolean, autoIndent?: boolean): Item {
    let insertBefore: Item | null | undefined;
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

    if (above) {
      if (!firstSelected) {
        insertBefore = this.firstDisplayedItem;
      } else {
        insertBefore = firstSelected;
      }
    } else {
      if (!lastSelected) {
        // NOTE: Preserved from the original — `glastDisplayedItem` is a typo
        // for lastDisplayedItem that has always evaluated to undefined, so
        // this branch falls through to the !insertBefore default below.
        // Fixing it would change live insert behavior.
        const glastDisplayedItem = (this as unknown as Record<string, Item | undefined>)['glastDisplayedItem'];
        insertBefore = glastDisplayedItem != null ? glastDisplayedItem.nextBranch : undefined;
      } else {
        insertBefore = this.getNextDisplayedItem(lastSelected);
        if (!lastSelected.contains(insertBefore ?? null)) {
          insertBefore = lastSelected.nextBranch;
        }
      }
    }

    if (!insertBefore) {
      insertBefore = (lastSelected != null ? lastSelected.nextBranch : undefined) != null ? (lastSelected != null ? lastSelected.nextBranch : undefined) : this.hoistedItem.nextBranch;
    }

    if (autoIndent) {
      insertItem.indent = Math.max(lastSelected?.depth ?? 0, insertBefore?.depth ?? 0, this.hoistedItem.depth + 1);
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
  _getInsertBeforeItemFromInsertAfterItemAtDepth(insertAfterItem: Item | null | undefined, depth: number): Item | null | undefined {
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

  _moveLinesInDirection(direction: 'up' | 'down' | 'left' | 'right'): void {
    const {
      selection
    } = this;
    const moveItems = selection.displayedAncestorSelectedItems;

    if (moveItems.length) {
      let insertAfterItem;
      const {
        outline
      } = this;
      const minDepth = this.hoistedItem.depth + 1;
      let minMovedItemDepth = Number.MAX_VALUE;
      for (const each of moveItems) {
        minMovedItemDepth = Math.min(each.depth, minMovedItemDepth);
      }
      const displayedItems = (this.itemBuffer.getSpans(0, this.itemBuffer.getSpanCount()) as ItemSpan[]).map(each => each.item);
      const items = moveItems.concat(selection.trailingHiddenDescendentItems);
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      const dontShiftItems = new Set<Item>();
      let insertBeforeItem: Item | null | undefined = null;
      let indentDelta = 0;

      switch (direction) {
        case 'up':
          if (!(insertBeforeItem = this.getPreviousDisplayedItem(firstItem))) {
            return;
          }
          if ((insertAfterItem = this.getPreviousDisplayedItem(insertBeforeItem))) {
            insertBeforeItem = this._getInsertBeforeItemFromInsertAfterItemAtDepth(insertAfterItem, minMovedItemDepth);
          }
          break;

        case 'down':
          if ((insertAfterItem = this.getNextDisplayedItem(lastItem))) {
            insertBeforeItem = this._getInsertBeforeItemFromInsertAfterItemAtDepth(insertAfterItem, minMovedItemDepth);
          } else {
            return;
          }
          break;

        case 'left':
          indentDelta = -1;
          for (const each of items) {
            if (!this.isDisplayed(each)) {
              const ancestor = this.getDisplayedAncestor(each);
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
            for (const each of items) {
              if (!dontShiftItems.has(each)) {
                each.indent = Math.max(minDepth, each.indent + indentDelta);
              }
            }
          }
          outline.insertItemsBefore(items, insertBeforeItem);
        });
        this.itemBuffer.ignoreItemsAddedToOutline--;
        this.forceDisplayed(displayedItems);
        selection.restoreAfterMove();
        this.moveSelectionToItems(selection);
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
          first.parent!.insertChildrenBefore(group, first);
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
      const collapsedClones: Item[] = [];
      const clonedItems: Item[] = [];

      for (const each of items) {
        clonedItems.push(each.clone(false, (oldID, cloneID, clonedItem) => {
          const oldItem = outline.getItemForID(oldID);
          if (oldItem === selection.startItem) {
            selection.startItem = clonedItem;
          }
          if (oldItem === selection.endItem) {
            selection.endItem = clonedItem;
          }
          if (this.isCollapsed(oldItem)) {
            collapsedClones.push(clonedItem);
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
      const displayedItems = (this.itemBuffer.getSpans(0, this.itemBuffer.getSpanCount()) as ItemSpan[]).map((each) => each.item);
      const spanIndex = this.itemBuffer.getItemSpanForItem(items[0])!.getSpanIndex();
      const {
        outline
      } = this;

      this.maintainScrollPoint(() => {
        return outline.groupUndo(() => {
          outline.beginChanges();
          outline.removeItems(items);
          return outline.endChanges(() => {
            return this.forceDisplayed(displayedItems.filter(each => !items.includes(each)));
          });
        });
      });

      let nextSelectedItem = (this.itemBuffer.getSpan(spanIndex) as ItemSpan | undefined)?.item;
      if (nextSelectedItem == null) { nextSelectedItem = (this.itemBuffer.getSpan(spanIndex - 1) as ItemSpan | undefined)?.item; }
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

  _moveBranchesInDirection(direction: 'up' | 'down' | 'left' | 'right'): void {
    const items = Item.getCommonAncestors(this.selection.displayedAncestorSelectedItems);

    if (items.length > 0) {
      let newNextSibling, newParent;
      const startItem = items[0];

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
          newParent = startItemParent!.parent;
          newNextSibling = this.getNextDisplayedSibling(startItemParent);
          while (newNextSibling && items.includes(newNextSibling)) {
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
          first.parent!.insertChildrenBefore(group, first);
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
      const expandedClones: Item[] = [];
      const clonedItems: Item[] = [];

      for (const each of items) {
        clonedItems.push(each.clone(true, (oldID, cloneID, clonedItem) => {
          const oldItem = outline.getItemForID(oldID);
          if (oldItem === selection.startItem) {
            selection.startItem = clonedItem;
          }
          if (oldItem === selection.endItem) {
            selection.endItem = clonedItem;
          }
          if (this.isExpanded(oldItem)) {
            expandedClones.push(clonedItem);
          }
        })
        );
      }

      const last = items[items.length - 1];
      const insertBefore = last.nextSibling;
      const parent = insertBefore?.parent ?? items[0].parent;

      this.maintainScrollPoint(() => {
        this.setExpanded(expandedClones);
        return parent!.insertChildrenBefore(clonedItems, insertBefore);
      });
      this.moveSelectionToItems(selection);
      return this.scrollRangeToVisible();
    }
  }

  promoteChildBranches(): void {
    const item = this.selection.startItem;
    if (item) {
      this.moveBranches(item.children, item.parent!, item.nextSibling);
      this.outline.undoManager.setActionName('Promote Children');
    }
  }

  demoteTrailingSiblingBranches(): void {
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
        this.outline.undoManager.setActionName('Demote Siblings');
      }
    }
  }

  moveBranchesToParent(items: Item[] | null | undefined, newParent: Item): void {
    const selectedCommonAncestors = Item.getCommonAncestors(items != null ? items : this.selection.displayedAncestorSelectedItems);
    for (const each of selectedCommonAncestors) {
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

  moveBranches(items: Item[] | null | undefined, newParent: Item, newNextSibling?: Item | null, options?: { moveSelectionWithItems?: boolean; scrollRangeToVisible?: boolean }): void {
    if (options == null) { options = {}; }
    if (options.moveSelectionWithItems == null) { options.moveSelectionWithItems = true; }
    if (options.scrollRangeToVisible == null) { options.scrollRangeToVisible = true; }

    items = Item.getCommonAncestors(items != null ? items : this.selection.displayedAncestorSelectedItems);
    for (const each of items) {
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
    let selection: SelectionLike = this.selection;
    const itemsOutline = items[0].outline;

    assert(newParent.outline === outline, 'newParent must be in editor outline');
    assert(!newNextSibling || (newNextSibling.outline === outline), 'newNextSibling must be in editor outline');

    for (const each of items) {
      assert(each.outline === itemsOutline, 'items must all be part of same outline');
    }

    if (outline !== itemsOutline) {
      itemsOutline.groupUndoAndChanges(() => Item.removeItemsFromParents(items!));
      const importedItems = [];
      for (const each of items) {
        importedItems.push(outline.importItem(each));
      }
      items = importedItems;
    }

    // If new parent is displayed then make sure that all visible moved items
    // are also displayed after the move.
    // NOTE: The original reused one loop variable for both levels here, so the
    // inner descendant loop clobbered the outer `each` — with for-of consts
    // the loops are independent, but iteration order and pushes are identical
    // because the outer binding was never read after the inner loop.
    const forceDisplayItems: Item[] = [];
    if (this.isDisplayed(newParent)) {
      for (const each of items) {
        if (this.isDisplayed(each)) {
          forceDisplayItems.push(each);
        }
        for (const eachDescendant of each.descendants) {
          if (this.isDisplayed(eachDescendant)) {
            forceDisplayItems.push(eachDescendant);
          }
        }
      }
    }

    // If don't want to move selection with moved branches then first determine
    // if selection is part of moved branches and if so move selection before
    // first branch, or after last branch.
    if (!options.moveSelectionWithItems) {
      let moveSelectionAwayFromItems = false;
      const startItem = selection.startItem;
      if (startItem) {
        for (const each of items) {
          if ((each === startItem) || each.contains(startItem)) {
            moveSelectionAwayFromItems = true;
          }
        }
      }
      const endItem = selection.endItem;
      if (endItem) {
        for (const each of items) {
          if ((each === endItem) || each.contains(endItem)) {
            moveSelectionAwayFromItems = true;
          }
        }
      }
      if (moveSelectionAwayFromItems) {
        const newStartItem = this.getNextDisplayedItem(items[items.length - 1].lastBranchItem) ?? this.getPreviousDisplayedItem(items[0]);
        if (newStartItem) {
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
        Item.removeItemsFromParents(items!);
        newParent.insertChildrenBefore(items!, newNextSibling);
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

  deleteBranches(items?: Item[] | null): void {
    items = Item.getCommonAncestors(items != null ? items : this.selection.displayedAncestorSelectedItems);
    if (items.length) {
      const spanIndex = this.itemBuffer.getItemSpanForItem(items[0])!.getSpanIndex();
      this.maintainScrollPoint(() => {
        return this.outline.groupUndoAndChanges(() => Item.removeItemsFromParents(items!));
      });
      let nextSelection = (this.itemBuffer.getSpan(spanIndex) as ItemSpan | undefined)?.item;
      if (nextSelection == null) { nextSelection = (this.itemBuffer.getSpan(spanIndex - 1) as ItemSpan | undefined)?.item; }
      if (nextSelection) {
        this.moveSelectionToItems(nextSelection);
      }
      return this.scrollRangeToVisible();
    }
  }

  toggleTypingAttribute(name: string, value?: unknown): void {
    const {
      typingAttributes
    } = this;
    if (typingAttributes[name] !== undefined) {
      delete typingAttributes[name];
    } else {
      typingAttributes[name] = value || null;
    }
    this.typingAttributes = typingAttributes;
  }

  toggleTextAttribute(name: string, attributes?: Record<string, unknown>): void {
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
      const longestRange: Partial<Range> = {};
      const startItem = selection.startItem!;
      let startOffset = selection.startOffset!;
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

      // NOTE: Preserved from the original — longestRange is filled with
      // location/length, so `end` here is always undefined (anchorOffset 0).
      this.moveSelectionToItems(startItem, longestRange.location, startItem, (longestRange as { end?: number }).end);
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

  _transformSelectedText(transform: (item: Item, start: number, end: number) => void): void {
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
      const startOffset = selection.startOffset!;
      const {
        endItem
      } = selection;
      const endOffset = selection.endOffset!;

      for (const each of selection.displayedAncestorSelectedItems) {
        if ((each === startItem) && (each === endItem)) {
          transform(each, startOffset, endOffset);
        } else if (each === startItem) {
          transform(each, startOffset, each.bodyString.length);
        } else if (each === endItem) {
          transform(each, 0, endOffset);
        } else {
          transform(each, 0, each.bodyString.length);
        }
      }
    }));

    return this.moveSelectionToItems(selection);
  }

  insertDate(completedCallback?: (result: boolean) => void): void {
    this.getDateFromUser('Insert Date', '%@', date => {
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

  getItemAttributesFromUser(placeholder: string, callback: (attributeNames: string[] | null | undefined) => void): void {
    this.nativeEditor.getItemAttributesFromUserCallback(placeholder, callback);
  }

  getDateFromUser(placeholder: string, stringTemplate: string, callback: (date: Date | null | undefined) => void): void {
    this.nativeEditor.getDateFromUserDateStringTemplateCallback(placeholder, stringTemplate, callback);
  }

  setAttribute(items: Item[] | null | undefined, name: string, value: unknown, scrollRangeToVisible?: boolean): void {
    if (scrollRangeToVisible == null) { scrollRangeToVisible = true; }
    const attributes: Record<string, unknown> = {};
    attributes[name] = value;
    return this.setAllAttributes(items, attributes, scrollRangeToVisible);
  }

  setAllAttributes(items: Item[] | null | undefined, attributes: Record<string, unknown>, scrollRangeToVisible?: boolean): void {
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

  hasAttribute(name: string, items?: Item[] | null): boolean {
    return this.hasAllAttributes([name], items);
  }

  hasAllAttributes(attributes: string[], items?: Item[] | null): boolean {
    if (items == null) { items = this.selection.displayedSelectedItems; }
    if (items) {
      for (const eachItem of items) {
        for (const eachAttribute of attributes) {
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

  toggleAttribute(name: string, value?: string | null, items?: Item[] | null, scrollRangeToVisible?: boolean): void {
    if (value == null) { value = ''; }
    if (scrollRangeToVisible == null) { scrollRangeToVisible = true; }
    if (items == null) { items = this.selection.displayedSelectedItems; }
    if (this.hasAttribute(name, items)) {
      value = null;
    }
    return this.setAttribute(items, name, value, scrollRangeToVisible);
  }

  toggleUserSelectedAttribute(items?: Item[] | null, scrollRangeToVisible?: boolean, completedCallback?: (result: boolean) => void): void {
    if (scrollRangeToVisible == null) { scrollRangeToVisible = true; }
    if (items == null) { items = this.selection.displayedSelectedItems; }
    return this.getItemAttributesFromUser('Tag With', attributeNames => {
      if (attributeNames) {
        let attributes: Record<string, unknown>;
        if (this.hasAllAttributes(attributeNames, items)) {
          attributes = {};
          for (const each of attributeNames) {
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
          const newCompletedCallback = function(result?: boolean) {
            outline.endUndoGrouping();
            return (typeof oldCompletedCallback === 'function' ? oldCompletedCallback(result!) : undefined);
          };
          const directSetAttributes = [];
          const commandSetAttributes = [];
          for (const each of attributeNames) {
            const commandName = `outline-editor:toggle-${each.substring(5)}`; // trim `data-` from front
            if (Birch.commands.hasCommand(this, commandName)) {
              commandSetAttributes.push({
                name: commandName});
            } else {
              directSetAttributes.push(each);
            }
          }
          if (directSetAttributes.length > 0) {
            attributes = {};
            for (const each of directSetAttributes) {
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
  serializeRange(location: number, length: number, options?: SerializationOptions): string {
    if (options == null) { options = {}; }
    return this.itemBuffer.serializeRange(location, length, options);
  }

  serializeItems(items: Item[], options?: SerializationOptions): string {
    if (options == null) { options = {}; }
    return this.itemBuffer.serializeItems(items, options);
  }

  deserializeItems(serializedItems: string, options?: SerializationOptions): Item[] | null {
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

  evaluateScript(script: string, options?: string | null): string {
    const result: { _wrappedValue: unknown } = {'_wrappedValue': null};
    try {
      if (options) {
        options = JSON.parse(options)._wrappedValue;
      }
      const func = eval(`(${script})`);
      // Referenced by evaluated scripts through the eval closure — not dead.
      const API_VERSION = {major: 0, minor: 9, patch: 0};
      void API_VERSION;
      // Converted inside the try so an unconvertible result is reported, not
      // thrown into the JSContext exception handler, which quits the app.
      result._wrappedValue = scriptResultToJSON(func(this, options));
    } catch (e) {
      const error = e as Error;
      result._wrappedValue = `${error.toString()}\n\n${error.stack}\n\n\tUse the Help > SDKRunner to debug`;
    }
    return JSON.stringify(result);
  }

  /*
  Section: Commands
  */

  performCommand(commandName: string, details?: unknown, completedCallback?: (handled?: boolean) => void): unknown {
    return Birch.commands.dispatch(this, commandName, details, completedCallback);
  }

  performCommands(commands: { name: string; details?: unknown }[], completedCallback?: (result?: boolean) => void): unknown {
    const next = commands.shift();
    if (next) {
      return this.performCommand(next.name, next.details, () => {
        return this.performCommands(commands, completedCallback);
      });
    } else {
      return (typeof completedCallback === 'function' ? completedCallback() : undefined);
    }
  }

  validateCommandMenuItem(commandName: string, _menuItem?: unknown): boolean | undefined {
    switch (commandName) {
      case 'outline-editor:undo':
        return this.outline.undoManager.canUndo();
      case 'outline-editor:redo':
        return this.outline.undoManager.canRedo();
    }
  }

  insertTab(_e?: unknown): void {
    const {
      selection
    } = this;
    return this.replaceRangeWithString(selection.location!, selection.length, '\t');
  }

  insertBacktab(_e?: unknown): void {}

  backspace(_e?: unknown): void {
    const {
      selection
    } = this;
    const deleteRange = {location: selection.location!, length: selection.length};
    if ((deleteRange.length === 0) && (deleteRange.location > 0)) {
      deleteRange.location--;
      deleteRange.length = 1;
    }
    return this.replaceRangeWithString(deleteRange.location, deleteRange.length, '');
  }

  undo(): void {
    this.outline.undoManager.undo();
  }

  redo(): void {
    this.outline.undoManager.redo();
  }

  /*
  Section: Delegate
  */

  clickedOnItemLink(item: Item, link: string): boolean {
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

  getGuideRangesForVisibleRange(location: number, length: number): number[] {
    const itemSpansInRange = this.itemBuffer.getSpansInRange(location, length, true) as ItemSpan[];
    const {
      hoistedItem
    } = this;
    const ancestors = new Set<Item | null>();
    ancestors.add(hoistedItem);
    const guideRanges: number[] = [];

    for (const eachSpan of itemSpansInRange) {
      const {
        item
      } = eachSpan;
      let ancestor: Item | null = item;
      while (!ancestors.has(ancestor)) {
        const ancestorSpan = this.itemBuffer.getItemSpanForItem(ancestor);
        const lastDisplayedSpan = this.itemBuffer.getItemSpanForItem(this.getLastDisplayedDescendantOrSelf(ancestor));
        if (ancestorSpan && (ancestorSpan !== lastDisplayedSpan)) {
          location = ancestorSpan.getLocation();
          const end = lastDisplayedSpan!.getEnd();
          guideRanges.push(location);
          guideRanges.push(end - location);
        }
        ancestors.add(ancestor);
        ancestor = ancestor!.parent;
      }
    }
    return guideRanges;
  }

  getGapLocationsForVisibleRange(location: number, length: number): number[] {
    const itemSpansInRange = this.itemBuffer.getSpansInRange(location, length, true) as ItemSpan[];
    const {
      selection
    } = this;
    const {
      selectedItems
    } = selection;
    const selectionStart = selection.start!;
    const selectionEnd = selection.end!;
    const gapLocations: number[] = [];

    for (let index = 0; index < itemSpansInRange.length; index++) {
      const eachSpan = itemSpansInRange[index];
      const eachItem = eachSpan.item;
      const nextItemInBuffer = itemSpansInRange[index + 1]?.item;
      if (nextItemInBuffer || eachItem.firstChild) {
        const nextItem = eachItem.nextItem;
        if (nextItem && (nextItem !== nextItemInBuffer)) {
          // Now we know there is a gap. Next question... is that gap ever
          // selectable. And if it is selectable at what indentation level
          // should the gap be drawn?
          if (this.getDisplayedAncestor(nextItem) != null) {
            const gapItemLocation = eachSpan.getLocation();
            const gapItemEnd = gapItemLocation + eachItem.bodyString.length;
            let gapSelected = 0;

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

export { OutlineEditor };