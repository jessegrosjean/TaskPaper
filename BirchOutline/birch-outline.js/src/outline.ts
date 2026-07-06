import { Emitter, Disposable, CompositeDisposable } from 'event-kit';
import { ItemSerializer } from './item-serializer';
import { UndoManager } from './undo-manager';
import { ItemPath } from './item-path';
import type { ItemPathOptions } from './item-path';
import { Mutation } from './mutation';
import shortid from './shortid';
import { assert } from './util';
import { Birch } from './birch';
import { Item } from './item';
import type { AttributedString } from './attributed-string';
import type { SerializationOptions, OutlineChangeDelegate } from './types';

// Public: A mutable outline of {Item}s.
//
// Use outlines to create new items, find existing items, watch for changes
// in items, and add/remove items.
//
// When you add/remove items using the outline's methods the items children are
// left in place. For example if you remove an item, it's chilren stay in the
// outline and are reasigned to a new parent item.
//
// ## Examples
//
// Group multiple changes:
//
// ```javascript
// outline.groupUndoAndChanges(function() {
//   root = outline.root;
//   root.appendChildren(outline.createItem());
//   root.appendChildren(outline.createItem());
//   root.firstChild.bodyString = 'first';
//   root.lastChild.bodyString = 'last';
// });
// ```
//
// Watch for outline changes:
//
// ```javascript
// disposable = outline.onDidChange(function(mutation) {
//   switch(mutation.type) {
//     case Mutation.ATTRIBUTE_CHANGED:
//       console.log(mutation.attributeName);
//       break;
//     case Mutation.BODY_CHANGED:
//       console.log(mutation.target.bodyString);
//       break;
//     case Mutation.CHILDREN_CHANGED:
//       console.log(mutation.addedItems);
//       console.log(mutation.removedItems);
//       break;
//   }
// });
// ...
// disposable.dispose()
// ```
class Outline {
  static ChangeDone = 'Done';
  static ChangeUndone = 'Undone';
  static ChangeRedone = 'Redone';
  static ChangeCleared = 'Cleared';

  static outlines: Outline[] = [];

  // Public: Read-only unique (not persistent) {String} outline ID.
  id: string;

  type: string;
  metadata: Map<string, unknown>;
  idsToItems: Map<string, Item>;
  branchContentIDsToItems: Map<string, Item> | null;
  retainCount = 0;
  changes: Mutation[] | null = null;
  changeCount = 0;
  undoSubscriptions: CompositeDisposable;
  changingCount = 0;
  changesCallbacks: ((changes: Mutation[]) => void)[] | null = null;
  coalescingMutation: Mutation | null = null;
  stoppedChangingDelay = 300;
  stoppedChangingTimeout: unknown = null;

  // Public: Read-only root {Item} in the outline.
  root: Item;

  changeDelegateProcessing: number;
  changeDelegate: OutlineChangeDelegate | null | undefined;
  disableMutationEvents?: boolean;
  undoManager: UndoManager;
  emitter: Emitter;
  destroyed?: boolean;
  // Never assigned anywhere (preserved from the original CoffeeScript) — the
  // branch that reads it in nextOutlineUniqueItemID is dead.
  loadingLIUsedIDs?: Record<string, boolean>;

  get serializedMetadata(): string {
    const metadata: Record<string, unknown> = {};
    this.metadata.forEach((value, key) => { metadata[key] = value; });
    return JSON.stringify(metadata);
  }

  set serializedMetadata(jsonMetadata: string) {
    const metadata = JSON.parse(jsonMetadata);
    if (metadata) {
      this.metadata = new Map();
      for (const each of Object.keys(metadata)) {
        this.setMetadata(each, metadata[each]);
      }
    }
  }

  get isEmpty(): boolean {
    const {
      firstChild
    } = this.root;
    return !firstChild ||
        (!firstChild.nextItem &&
        (firstChild.bodyString.length === 0));
  }

  // Public: Read-only {Array} {Item}s in the outline (except the root).
  get items(): Item[] {
    return this.root.descendants;
  }

  // Public: Read-only {Boolean} true if outline is changing.
  get isChanging(): boolean {
    // NOTE: The original compared this.startItem/endItem/startOffset/
    // endOffset — selection fields that have never existed on Outline, so it
    // always returned true. The getter has no callers; changingCount > 0 is
    // the evident intent.
    return this.changingCount > 0;
  }

  /*
  Section: Construction
  */

  // Public: Create a new outline.
  //
  // - `type` (optional) {String} outline type. Default to {ItemSerializer.TEXTType}.
  // - `serialization` (optional) {String} Serialized outline content of `type` to load.
  constructor(type?: string | null, serialization?: string | null) {
    this.id = shortid();
    this.metadata = new Map();
    this.idsToItems = new Map();
    this.branchContentIDsToItems = null;
    this.type = type != null ? type : ItemSerializer.TEXTType;
    this.root = this.createItem('', Birch.RootID);
    this.root.isInOutline = true;
    this.changeDelegateProcessing = 0;
    this.changeDelegate = ItemSerializer.getSerializationsForType(this.type)[0]?.changeDelegate;
    const undoManager = new UndoManager();
    this.undoManager = undoManager;
    this.emitter = new Emitter();

    this.undoSubscriptions = new CompositeDisposable();
    this.undoSubscriptions.add(undoManager.onDidCloseUndoGroup(group => {
      if (!undoManager.isUndoing && !undoManager.isRedoing && (group!.length > 0)) {
        this.updateChangeCount(Outline.ChangeDone);
      }
    })
    );
    this.undoSubscriptions.add(undoManager.onWillUndo(() => {
      this.breakUndoCoalescing();
    })
    );
    this.undoSubscriptions.add(undoManager.onDidUndo(() => {
      this.updateChangeCount(Outline.ChangeUndone);
      this.breakUndoCoalescing();
    })
    );
    this.undoSubscriptions.add(undoManager.onWillRedo(() => {
      this.breakUndoCoalescing();
    })
    );
    this.undoSubscriptions.add(undoManager.onDidRedo(() => {
      this.updateChangeCount(Outline.ChangeRedone);
      this.breakUndoCoalescing();
    })
    );

    this.getTagAttributeNamesToValues();

    if (serialization) {
      this.reloadSerialization(serialization);
    }
  }

  // Public: Returns a TaskPaper {Outline}.
  //
  // The outline is configured to handle TaskPaper content at runtime. For
  // example when you set attributes through the {Item} API they are encoded in
  // the item body text as @tags. And when you modify the body text @tags are
  // parsed out and stored as attributes.
  //
  // - `content` {String} (optional) outline content in TaskPaper format.
  static createTaskPaperOutline(content?: string | null): Outline {
    return new Outline(ItemSerializer.TaskPaperType, content);
  }

  static createWriteRoomOutline(content?: string | null): Outline {
    return new Outline(ItemSerializer.WriteRoomType, content);
  }

  destroy(): void {
    if (!this.destroyed) {
      if (this.undoSubscriptions != null) {
        this.undoSubscriptions.dispose();
      }
      if (this.undoManager != null) {
        this.undoManager.removeAllActions();
      }
      this.undoManager.disableUndoRegistration();
      this.destroyed = true;
      this.emitter.emit('did-destroy');
    }
  }

  /*
  Section: Finding Outlines
  */

  // Public: Retrieves all open {Outline}s.
  //
  // Returns an {Array} of {Outline}s.
  static getOutlines(): Outline[] {
    return this.outlines.slice();
  }

  // Public: Returns existing {Outline} with the given outline id.
  //
  // - `id` {String} outline id.
  static getOutlineForID(id: string): Outline | undefined {
    for (const each of this.outlines) {
      if (each.id === id) {
        return each;
      }
    }
  }

  static addOutline(outline: Outline): Outline {
    return this.addOutlineAtIndex(outline, this.outlines.length);
  }

  static addOutlineAtIndex(outline: Outline, index: number): Outline {
    assert(!this.getOutlineForID(outline.id));
    this.outlines.splice(index, 0, outline);
    outline.onDidDestroy(() => {
      this.removeOutline(outline);
    });
    return outline;
  }

  static removeOutline(outline: Outline): void {
    const index = this.outlines.indexOf(outline);
    if (index !== -1) { this.removeOutlineAtIndex(index); }
  }

  static removeOutlineAtIndex(index: number): void {
    const [outline] = this.outlines.splice(index, 1);
    if (outline != null) { outline.destroy(); }
  }

  /*
  Section: Lifecycle
  */

  isRetained(): boolean { return this.retainCount > 0; }

  retain(): Outline {
    assert(!this.destroyed, 'Cant retain destroyed outline');
    if (this.retainCount === 0) {
      Outline.addOutline(this);
    }
    this.retainCount++;
    return this;
  }

  release(): Outline {
    this.retainCount--;
    if (!this.isRetained()) { this.destroy(); }
    return this;
  }

  /*
  Section: Metadata
  */

  getMetadata(key: string): unknown {
    return this.metadata.get(key);
  }

  setMetadata(key: string, value: unknown): void {
    if (value) {
      try {
        JSON.stringify(value);
        this.metadata.set(key, value);
      } catch (e) {
        console.log(`value: ${value} not JSON serializable ${e}`);
      }
    } else {
      this.metadata.delete(key);
    }
    this.updateChangeCount(Outline.ChangeDone);
  }

  /*
  Section: Events
  */

  // Public: Invoke the given callback when the outline begins a series of
  // changes.
  //
  // * `callback` {Function} to be called when the outline begins updating.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidBeginChanges(callback: () => void): Disposable {
    return this.emitter.on('did-begin-changes', callback);
  }

  // Public: Invoke the given callback _before_ the outline changes.
  //
  // * `callback` {Function} to be called when the outline will change.
  //   * `mutation` {Mutation} describing the change.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onWillChange(callback: (mutation: Mutation) => void): Disposable {
    return this.emitter.on('will-change', callback);
  }

  // Public: Invoke the given callback when the outline changes.
  //
  // See {Outline} Examples for an example of subscribing to this event.
  //
  // - `callback` {Function} to be called when the outline changes.
  //   - `mutation` {Mutation} describing the changes.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidChange(callback: (mutation: Mutation) => void): Disposable {
    return this.emitter.on('did-change', callback);
  }

  // Public: Invoke the given callback when the outline ends a series of
  // changes.
  //
  // * `callback` {Function} to be called when the outline ends updating.
  //   - `changes` {Array} of {Mutation}s.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidEndChanges(callback: (changes: Mutation[]) => void): Disposable {
    return this.emitter.on('did-end-changes', callback);
  }

  // Public: Invoke the given callback when the outline's change count is
  // updated.
  //
  // - `callback` {Function} to be called when change count is updated.
  //   - `changeType` The type of change made to the document.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidUpdateChangeCount(callback: (changeType: string) => void): Disposable {
    return this.emitter.on('did-update-change-count', callback);
  }

  onWillReload(callback: () => void): Disposable {
    return this.emitter.on('will-reload', callback);
  }

  onDidReload(callback: () => void): Disposable {
    return this.emitter.on('did-reload', callback);
  }

  // Public: Invoke the given callback when the outline is destroyed.
  //
  // - `callback` {Function} to be called when the outline is destroyed.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidDestroy(callback: () => void): Disposable {
    return this.emitter.on('did-destroy', callback);
  }

  getStoppedChangingDelay(): number { return this.stoppedChangingDelay; }

  /*
  Section: Reading Items
  */

  // Public: Returns {Item} for given id.
  //
  // - `id` {String} id.
  getItemForID(id: string): Item | undefined {
    return this.idsToItems.get(id);
  }

  getItemsForIDs(ids: string[] | null | undefined): Item[] {
    if (!ids) { return []; }

    const items: Item[] = [];
    for (const eachID of ids) {
      const each = this.getItemForID(eachID);
      if (each) {
        items.push(each);
      }
    }
    return items;
  }

  getItemForBranchContentID(contentID: string): Item | undefined {
    if (!this.branchContentIDsToItems) {
      this.branchContentIDsToItems = new Map();
      for (const each of this.root.descendants) {
        this.branchContentIDsToItems.set(each.branchContentID, each);
      }
    }
    return this.branchContentIDsToItems.get(contentID);
  }

  getItemForFuzzyContentID(_fuzzyContentID: string): void {}

  getAttributeNamesToValues(autoIncludeAttributes?: string[], excludeAttributes?: string[]): [string, Set<unknown>][] {
    if (autoIncludeAttributes == null) { autoIncludeAttributes = []; }
    if (excludeAttributes == null) { excludeAttributes = []; }
    const namesToValues = new Map<string, Set<unknown>>();

    for (const each of autoIncludeAttributes) {
      namesToValues.set(each, new Set());
    }

    for (const each of this.root.descendants) {
      for (const eachAttributeName of Object.keys(each.attributes!)) {
        if (excludeAttributes.indexOf(eachAttributeName) === -1) {
          const valuesSet = namesToValues.get(eachAttributeName) ?? new Set();
          for (const eachValue of each.getAttribute(eachAttributeName, undefined, true)) {
            valuesSet.add(eachValue);
          }
          namesToValues.set(eachAttributeName, valuesSet);
        }
      }
    }

    const entries = Array.from(namesToValues.entries());
    entries.sort((a, b) => a[0].localeCompare(b[0]));
    return entries;
  }

  getTagAttributeNamesToValues(autoIncludeAttributes?: string[], excludeAttributes?: string[]): [string, Set<unknown>][] {
    if (autoIncludeAttributes == null) { autoIncludeAttributes = []; }
    if (excludeAttributes == null) { excludeAttributes = []; }
    return this.getAttributeNamesToValues(autoIncludeAttributes, excludeAttributes).filter(each => each[0].substring(0, 5) === 'data-');
  }

  // Public: Evaluate the [item path
  // search](https://guide.taskpaper.com/reference/searches/) starting from
  // this outline's {Outline.root} item or from the passed in `contextItem` if
  // present.
  //
  // - `itemPath` {String} itempath expression.
  // - `contextItem` (optional) defaults to {Outline.root}.
  //
  // Returns an {Array} of matching {Item}s.
  evaluateItemPath(itemPath: string, contextItem?: Item | null, options?: ItemPathOptions): Item[] {
    if (options == null) { options = {}; }
    if (options.root == null) { options.root = this.root; }
    if (options.types == null) { options.types = ItemSerializer.getSerializationsForType(this.type)[0].itemPathTypes; }
    if (contextItem == null) { contextItem = this.root; }
    return ItemPath.evaluate(itemPath, contextItem, options);
  }

  /*
  Section: Creating Items
  */

  // Public: Create a new item. The new item is owned by this outline, but is
  // not yet inserted into it so it won't be visible until you insert it.
  //
  // - `text` (optional) {String} or {AttributedString}.
  createItem(text?: string | AttributedString | null, id?: string | null, remapIDCallback?: (oldID: string, newID: string, item: Item) => void): Item {
    return new Item(this, text, id, remapIDCallback);
  }

  // Public: The cloned item is owned by this outline, but is not yet inserted
  // into it so it won't be visible until you insert it.
  //
  // - `item` {Item} to clone.
  // - `deep` (optional) defaults to true.
  //
  // Returns Clone of the given {Item}.
  cloneItem(item: Item, deep?: boolean, remapIDCallback?: (oldID: string, newID: string, item: Item) => void): Item {
    if (deep == null) { deep = true; }
    assert(!item.isOutlineRoot, 'Can not clone root');
    assert(item.outline === this, 'Item must be owned by this outline');

    const clonedItem = this.createItem(item.bodyAttributedString.clone());

    if (item.attributes) {
      clonedItem.attributes = Object.assign({}, item.attributes);
    }

    clonedItem.indent = item.depth;

    let eachChild = deep ? item.firstChild : null;
    if (eachChild) {
      const clonedChildren = [];
      while (eachChild) {
        const clonedChild = this.cloneItem(eachChild, deep);
        clonedChild.indent = eachChild.indent;
        clonedChildren.push(clonedChild);
        eachChild = eachChild.nextSibling;
      }
      clonedItem.insertChildrenBefore(clonedChildren, null, true);
    }

    if (typeof remapIDCallback === 'function') {
      remapIDCallback(item.id, clonedItem.id, clonedItem);
    }
    return clonedItem;
  }

  cloneItems(items: Item[], deep?: boolean, remapIDCallback?: (oldID: string, newID: string, item: Item) => void): Item[] {
    if (deep == null) { deep = true; }
    const clones = [];
    for (const each of items) {
      clones.push(this.cloneItem(each, deep, remapIDCallback));
    }
    return clones;
  }


  // Public: Creates a clone of the given {Item} from an external outline that
  // can be inserted into the current outline.
  //
  // - `item` {Item} to import.
  // - `deep` (optional) defaults to true.
  //
  // Returns {Item} clone.
  importItem(item: Item, deep?: boolean, remapIDCallback?: (oldID: string, newID: string, item: Item) => void): Item {
    if (deep == null) { deep = true; }
    assert(!item.isOutlineRoot, 'Can not import root item');
    assert(item.outline !== this, 'Item must not be owned by this outline');

    const importedItem = this.createItem(item.bodyAttributedString.clone(), item.id, remapIDCallback);

    if (item.attributes) {
      importedItem.attributes = Object.assign({}, item.attributes);
    }

    let eachChild = deep ? item.firstChild : null;
    if (eachChild) {
      const children = [];
      while (eachChild) {
        children.push(this.importItem(eachChild, deep));
        eachChild = eachChild.nextSibling;
      }
      importedItem.appendChildren(children);
    }

    return importedItem;
  }

  /*
  Section: Insert & Remove Items
  */

  // Public: Insert the items before the given `referenceItem`. If the
  // reference item isn't defined insert at the end of this outline.
  //
  // Unlike {Item::insertChildrenBefore} this method uses {Item::indent} to
  // determine where in the outline structure to insert the items. Depending on
  // the indent value these items may become referenceItem's parent, previous
  // sibling, or unrelated.
  //
  // - `items` {Item} or {Array} of {Item}s to insert.
  // - `referenceItem` Reference {Item} to insert before.
  insertItemsBefore(items: Item | Item[], referenceItem?: Item | null): void {
    if (!Array.isArray(items)) {
      items = [items];
    }

    if (!items.length) {
      return;
    }

    this.groupUndoAndChanges(() => {
      // 1. Group items into hiearhcies while saving roots.
      const roots = Item.buildItemHiearchy(items);

      // 1.1 Validate reference item.
      if (referenceItem) {
        assert(referenceItem.isInOutline, 'reference item must be in outline if defined');
        assert(referenceItem.outline === this, 'reference item outline must be this outline if defined');
      }

      // 2. Make sure each root has indent of at least 1 so that they will always
      // insert as children of outline.root.
      for (const each of roots) {
        if (each.indent < 1) {
          each.indent = 1;
        }
      }

      // 3. Group roots by indentation level so they can all be inseted in a
      // single mutation instent of one by one.
      const rootGroups: Item[][] = [];
      let currentDepth: number | undefined = undefined;
      let current: Item[] | undefined;
      for (const each of roots) {
        if (each.depth === currentDepth) {
          current!.push(each);
        } else {
          current = [each];
          rootGroups.push(current);
          currentDepth = each.depth;
        }
      }

      // 4. Insert root groups where appropriate in the outline.
      for (const eachGroup of rootGroups) {
        const eachGroupDepth = eachGroup[0].depth;
        // find insert point
        let parent = (referenceItem != null ? referenceItem.previousItemOrRoot : undefined) || this.root.lastBranchItem;
        let nextSibling = parent.firstChild;
        let parentDepth = parent.depth;
        while (parentDepth >= eachGroupDepth) {
          nextSibling = parent.nextSibling;
          parent = parent.parent!;
          parentDepth = parent.depth;
        }
        // restore indents and insert
        for (const each of eachGroup) {
          each.indent = eachGroupDepth - parent.depth;
        }
        parent.insertChildrenBefore(eachGroup, nextSibling, true);
      }

      // 5. Reparent covered trailing branches to last inserted root.
      const lastRoot = roots[roots.length - 1];
      const ancestorStack: Item[] = [];
      let each: Item | null = lastRoot;
      while (each) {
        ancestorStack.push(each);
        each = each.lastChild;
      }

      const trailingBranches: Item[] = [];
      while (referenceItem && (referenceItem.depth > lastRoot.depth)) {
        trailingBranches.push(referenceItem);
        referenceItem = referenceItem.nextBranch;
      }

      Item.buildItemHiearchy(trailingBranches, ancestorStack);
    });
  }

  // Public: Remove the items but leave their child items in the outline and
  // give them new parents.
  //
  // - `items` {Item} or {Item} {Array} to remove.
  removeItems(items: Item | Item[]): void {
    if (!Array.isArray(items)) {
      items = [items];
    }

    if (!(items.length > 0)) {
      return;
    }

    // Group items into contiguous ranges so they are easier to reason about
    // when grouping the removes for efficiency.
    const contiguousItemRanges: Item[][] = [];
    let previousItem: Item | undefined = undefined;
    let currentRange: Item[] | undefined;
    for (const each of items) {
      if (previousItem && (previousItem === each.previousItem)) {
        currentRange!.push(each);
      } else {
        currentRange = [each];
        contiguousItemRanges.push(currentRange);
      }
      previousItem = each;
    }

    this.groupUndoAndChanges(() => {
      for (const each of contiguousItemRanges) {
        this._removeContiguousItems(each);
      }
    });
  }

  _removeContiguousItems(items: Item[]): void {
    // 1. Collect all items to remove together with their children. Only
    // some of these items are to be removed, the others will be reinserted.
    const coveredItems: Item[] = [];
    const commonAncestors = Item.getCommonAncestors(items);
    const end = commonAncestors[commonAncestors.length - 1].nextBranch;
    let each: Item | null = items[0];
    while (each !== end) {
      coveredItems.push(each!);
      each = each!.nextItem;
    }

    // 2. Save item that reinserted items should be reinserted before.
    const insertBefore = coveredItems[coveredItems.length - 1].nextBranch;

    // 3. Figure out which items should be reinserted.
    const removeItemsSet = new Set<Item>();
    for (const eachItem of items) {
      removeItemsSet.add(eachItem);
    }
    const reinsertChildren: Item[] = [];
    for (const eachCovered of coveredItems) {
      if (!removeItemsSet.has(eachCovered)) {
        reinsertChildren.push(eachCovered);
      }
    }

    // 4. Remove the items that are actually meant to be removed.
    Item.removeItemsFromParents(items);

    // 5. Reinsert items that shouldn't have been removed
    this.insertItemsBefore(reinsertChildren, insertBefore);
  }

  /*
  Section: Changes
  */

  // Public: Determine if the outline is changed.
  //
  // Returns a {Boolean}.
  isChanged(): boolean {
    return this.changeCount !== 0;
  }

  // Public: Updates the receiver’s change count according to the given change
  // type.
  updateChangeCount(changeType: string): void {
    switch (changeType) {
      case Outline.ChangeDone:
        this.changeCount++;
        break;
      case Outline.ChangeUndone:
        this.changeCount--;
        break;
      case Outline.ChangeCleared:
        this.changeCount = 0;
        break;
      case Outline.ChangeRedone:
        this.changeCount++;
        break;
    }
    this.emitter.emit('did-update-change-count', changeType);
  }

  // Public: Group changes to the outline for better performance.
  //
  // - `callback` Callback that contains code to change {Item}s in this {Outline}.
  groupChanges(callback: () => void): void {
    this.beginChanges();
    callback();
    this.endChanges();
  }

  willChange(mutation: Mutation): void {
    this.emitter.emit('will-change', mutation);
  }

  beginChanges(): void {
    this.changingCount++;
    if (this.changingCount === 1) {
      this.changes = [];
      this.changesCallbacks = [];
      this.emitter.emit('did-begin-changes');
    }
  }

  itemDidChangeBody(item: Item, oldBody: string): void {
    if (!this.changeDelegate) { return; }
    this.changeDelegateProcessing++;
    this.changeDelegate.processItemDidChangeBody(item, oldBody);
    this.changeDelegateProcessing--;
  }

  itemDidChangeAttribute(item: Item, name: string, value: string | null | undefined, oldValue: string | null | undefined): void {
    if (!this.changeDelegateProcessing && this.changeDelegate) {
      this.changeDelegate.processItemDidChangeAttribute(item, name, value, oldValue);
    }
  }

  recordChange(mutation: Mutation): void {
    if (!this.undoManager.isUndoRegistrationEnabled()) {
      return;
    }

    // NOTE: `isUndoing || isUndoing` is preserved from the original
    // CoffeeScript — the second was presumably meant to be isRedoing, but
    // fixing it would change live undo-coalescing behavior.
    if (this.undoManager.isUndoing || this.undoManager.isUndoing) {
      this.breakUndoCoalescing();
    }

    if (this.coalescingMutation && this.coalescingMutation.coalesce(mutation)) {
      const metadata = this.undoManager.getUndoGroupMetadata();
      const undoSelection = metadata?.undoSelection as
        { anchorOffset: number; startOffset: number; headOffset: number; endOffset: number } | undefined;
      if (undoSelection && (this.coalescingMutation.type === Mutation.BODY_CHANGED)) {
        // Update the undo selection to match coalescingMutation
        undoSelection.anchorOffset = this.coalescingMutation.insertedTextLocation!;
        undoSelection.startOffset = this.coalescingMutation.insertedTextLocation!;
        undoSelection.headOffset = this.coalescingMutation.insertedTextLocation! + this.coalescingMutation.replacedTextLength;
        undoSelection.endOffset = this.coalescingMutation.insertedTextLocation! + this.coalescingMutation.replacedTextLength;
      }
    } else {
      this.undoManager.registerUndoOperation(mutation);
      this.coalescingMutation = mutation;
    }
  }

  didChange(mutation: Mutation): void {
    this.changes!.push(mutation);
    this.emitter.emit('did-change', mutation);
  }

  endChanges(callback?: (changes: Mutation[]) => void): void {
    if (callback) { this.changesCallbacks!.push(callback); }
    this.changingCount--;
    if (this.changingCount === 0) {
      this.branchContentIDsToItems = null;
      this.emitter.emit('did-end-changes', this.changes);
      const changesCallbacks = this.changesCallbacks!;
      this.changesCallbacks = null;
      for (const each of changesCallbacks) {
        each(this.changes!);
      }
      this.changes = null;
    }
  }

  /*
  Section: Undo
  */

  // Public: Group multiple changes into a single undo group.
  //
  // - `callback` Callback that contains code to change {Item}s in this {Outline}.
  groupUndo(callback: () => void): void {
    this.beginUndoGrouping();
    callback();
    this.endUndoGrouping();
  }

  // Public: Group multiple changes into a single undo and change
  // group. This is a shortcut for:
  //
  // ```javascript
  // outline.groupUndo(function() {
  //   outline.groupChanges(function() {
  //     console.log('all grouped up!');
  //   });
  // });
  // ```
  //
  // - `callback` Callback that contains code to change {Item}s in this {Outline}.
  groupUndoAndChanges(callback: () => void): void {
    this.beginUndoGrouping();
    this.beginChanges();
    callback();
    this.endChanges();
    this.endUndoGrouping();
  }

  beginUndoGrouping(metadata?: Record<string, unknown>): void {
    this.undoManager.beginUndoGrouping(metadata);
  }

  endUndoGrouping(): void {
    this.undoManager.endUndoGrouping();
  }

  breakUndoCoalescing(): void {
    this.coalescingMutation = null;
  }

  // Public: Undo the last undo group.
  undo(): void {
    this.undoManager.undo();
  }

  // Public: Redo the last undo group.
  redo(): void {
    this.undoManager.redo();
  }

  /*
  Section: Serialization
  */

  serializeItems(items: Item[], options?: SerializationOptions): string {
    if (options == null) { options = {}; }
    return ItemSerializer.serializeItems(items, options);
  }

  deserializeItems(serializedItems: string, options?: SerializationOptions): Item[] | null {
    if (options == null) { options = {}; }
    try {
      return ItemSerializer.deserializeItems(serializedItems, this, options);
    } catch {
      return null;
    }
  }

  // Public: Return a serialized {String} version of this Outline's content.
  //
  // - `options` (optional) Serialization options as defined in `{ItemSerializer.serializeItems}.
  //   `type` key defaults to {outline::type}.
  serialize(options?: SerializationOptions): string {
    if (options == null) { options = {}; }
    if (options['type'] == null) { options['type'] = this.type; }
    return ItemSerializer.serializeItems(this.root.descendants, options);
  }

  // Public: Reload the content of this outline using the given string serilaization.
  //
  // - `serialization` {String} outline serialization.
  // - `options` (optional) Deserialization options as defined in `{ItemSerializer.deserializeItems}.
  //   `type` key defaults to {outline::type}.
  reloadSerialization(serialization: string, options?: SerializationOptions): void {
    if (options == null) { options = {}; }
    if (serialization != null) {
      if (options['type'] == null) { options['type'] = this.type; }
      this.emitter.emit('will-reload');
      this.undoManager.removeAllActions();
      this.undoManager.disableUndoRegistration();
      this.groupChanges(() => {
        try {
          const items = ItemSerializer.deserializeItems(serialization, this, options!);
          this.root.removeChildren(this.root.children);
          this.root.appendChildren(items);
        } catch { /* a failed deserialization leaves the outline empty */ }
      });
      this.undoManager.enableUndoRegistration();
      this.updateChangeCount(Outline.ChangeCleared);
      this.emitter.emit('did-reload');
    }
  }

  /*
  Section: Debug
  */

  // Extended: Returns debug string for this item.
  toString(): string {
    return this.root.branchToString();
  }

  /*
  Section: Private Utility Methods
  */

  nextOutlineUniqueItemID(candidateID?: string | null): string {
    const {
      loadingLIUsedIDs
    } = this;
    for (;;) {
      const id = candidateID || shortid();
      if (loadingLIUsedIDs && !loadingLIUsedIDs[id]) {
        loadingLIUsedIDs[id] = true;
        return id;
      } else if (!this.idsToItems.get(id)) {
        return id;
      } else {
        candidateID = null;
      }
    }
  }
}

export { Outline };
