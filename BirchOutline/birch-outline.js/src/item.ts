/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS104: Avoid inline assignments
 * DS205: Consider reworking code to avoid use of IIFEs
 * DS206: Consider reworking classes to avoid initClass
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
import { AttributedString } from './attributed-string';
import stringHash from 'string-hash';
import { DateTime } from './date-time';
import { Mutation } from './mutation';
import _ from 'underscore-plus';
import { assert } from './util';
import type { Range } from './types';
import type { RunAttributes } from './run-buffer/run-span';


// Public: A paragraph of text in an {Outline}.
//
// Items cannot be created directly. Use {Outline::createItem} to create items.
//
// Items may contain other child items to form a hierarchy. When you move an
// item its children move with it. See the "Structure" and "Mutate Structure"
// sections for associated APIs. To move an item while leaving it's children in
// place see the methods in {Outline}s "Insert & Remove Items".
//
// Items may have associated attributes. You can add your own attributes by
// using the APIs described in the "Item Attributes" section. For example you might
// add a due date using the `data-due-date` attribute.
//
// Items have an associated paragraph of body text. You can access it as plain
// text or as an immutable {AttributedString}. You can also add and remove
// attributes from ranges of body text. See "Item Body Text" for associated
// APIs. While you can add these attributes at runtime, TaskPaper won't save
// them to disk since it saved in plain text without associated text run
// attributes.
//
// ## Examples
//
// Create Items:
//
// ```javascript
// var item = outline.createItem('Hello World!');
// outline.root.appendChildren(item);
// ```
//
// Add attributes to body text:
//
// ```javascript
// var item = outline.createItem('Hello World!');
// item.addBodyAttributeInRange('B', {}, 6, 5);
// item.addBodyAttributeInRange('I', {}, 0, 11);
// ```
//
// Reading attributes from body text:
//
// ```javascript
// var effectiveRange = {};
// var textLength = item.bodyString.length;
// var index = 0;
// while (index < textLength) {
//   console.log(item.getBodyAttributesAtIndex(index, effectiveRange));
//   index += effectiveRange.length;
// }
//```
export class Item {

  /*
  Section: Properties
  */

  // Public: Read-only unique {String} identifier.
  id: string;
  inOutline: boolean;
  hasBeenInOutline: boolean;
  cachedBranchContentID: string | null;
  body: AttributedString;
  bodyHighlighted: AttributedString | null;

  get contentID(): number {
    return stringHash(this.bodyString);
  }

  get branchContentID(): string {
    if (!this.cachedBranchContentID) {
      const childBranchContentIDs: (string | number)[] = [this.contentID];
      let each = this.firstChild;
      while (each) {
        childBranchContentIDs.push(each.branchContentID);
        each = each.nextSibling;
      }
      this.cachedBranchContentID = `${stringHash(childBranchContentIDs.join(''))}`;
    }
    return this.cachedBranchContentID;
  }

  // Public: Read-only {Outline} that this item belongs to.
  // TODO(types): Outline — typed for real in the outline-cluster commit.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  outline: any;

  /*
  Section: Structure
  */

  // Public: Read-only true if item is contained by root of owning {Outline}.
  get isInOutline() { return this.inOutline; }
  set isInOutline(isInOutline) {
    if (this.inOutline !== isInOutline) {
      if (isInOutline) {
        // After an item is first added to outline start recording undoable
        // changes for remainder of items existance.
        this.hasBeenInOutline = true;
        this.outline.idsToItems.set(this.id, this);
      } else {
        this.outline.idsToItems.delete(this.id);
      }

      this.inOutline = isInOutline;
      let each = this.firstChild;
      while (each) {
        each.isInOutline = isInOutline;
        each = each.nextSibling;
      }
    }
  }

  // Public: Read-only true if is {::outline} root {Item}.
  get isOutlineRoot() { return this === this.outline.root; }

  get localRoot(): Item {
    if (this.isInOutline) {
      return this.outline.root;
    } else {
      // eslint-disable-next-line @typescript-eslint/no-this-alias
      let each: Item = this;
      while (each.parent) {
        each = each.parent;
      }
      return each;
    }
  }

  // Public: Read-only depth of {Item} in outline structure. Calculated by
  // summing the {Item::indent} of this item and it's ancestors.
  get depth() {
    let depth = this.indent;
    let ancestor = this.parent;
    while (ancestor) {
      depth += ancestor.indent;
      ancestor = ancestor.parent;
    }
    return depth;
  }

  get row() {
    if (this.isOutlineRoot) {
      return -1;
    }
    let row = 0;
    let each = this.previousItem;
    while (each) {
      row++;
      each = each.previousItem;
    }
    return row;
  }

  // Public: Read-only parent {Item}.
  parent: Item | null = null;

  // Public: Read-only first child {Item}.
  firstChild: Item | null = null;

  // Public: Read-only last child {Item}.
  lastChild: Item | null = null;

  // Public: Read-only previous sibling {Item}.
  previousSibling: Item | null = null;

  // Public: Read-only next sibling {Item}.
  nextSibling: Item | null = null;

  // Public: Read-only previous branch {Item}.
  get previousBranch(): Item | null { return this.previousSibling || this.previousItem; }

  // Public: Read-only next branch {Item}.
  get nextBranch(): Item | null { return this.lastBranchItem.nextItem; }

  // Public: Read-only {Array} of ancestor {Item}s.
  get ancestors(): Item[] {
    const ancestors: Item[] = [];
    let each = this.parent;
    while (each) {
      ancestors.unshift(each);
      each = each.parent;
    }
    return ancestors;
  }

  // Public: Read-only {Array} of descendant {Item}s.
  get descendants(): Item[] {
    const descendants: Item[] = [];
    const end = this.nextBranch;
    let each = this.nextItem;
    while (each !== end) {
      descendants.push(each!);
      each = each!.nextItem;
    }
    return descendants;
  }

  // Public: Read-only last descendant {Item}.
  get lastDescendant(): Item | null {
    let each = this.lastChild;
    while (each != null ? each.lastChild : undefined) {
      each = each!.lastChild;
    }
    return each;
  }

  // Public: Read-only {Array} of this {Item} and its descendants.
  get branchItems(): Item[] {
    const { descendants } = this;
    descendants.unshift(this);
    return descendants;
  }

  // Public: Last {Item} in branch rooted at this item.
  get lastBranchItem(): Item { return this.lastDescendant || this; }

  // Public: Read-only previous {Item} in the outline.
  get previousItem(): Item | null {
    const {
      previousSibling
    } = this;
    if (previousSibling) {
      return previousSibling.lastBranchItem;
    } else {
      const {
        parent
      } = this;
      if (!parent || parent.isOutlineRoot) {
        return null;
      } else {
        return parent;
      }
    }
  }

  get previousItemOrRoot(): Item | null { return this.previousItem || this.parent; }

  // Public: Read-only next {Item} in the outline.
  get nextItem(): Item | null {
    const {
      firstChild
    } = this;
    if (firstChild) {
      return firstChild;
    }

    let {
      nextSibling
    } = this;
    if (nextSibling) {
      return nextSibling;
    }

    let {
      parent
    } = this;
    while (parent) {
      ({
        nextSibling
      } = parent);
      if (nextSibling) {
        return nextSibling;
      }
      ({
        parent
      } = parent);
    }

    return null;
  }

  // Public: Read-only has children {Boolean}.
  get hasChildren(): boolean { return !!this.firstChild; }

  // Public: Read-only {Array} of child {Item}s.
  get children(): Item[] {
    const children: Item[] = [];
    let each = this.firstChild;
    while (each) {
      children.push(each);
      each = each.nextSibling;
    }
    return children;
  }

  /*
  Section: Mutate Structure
  */

  // Public: Visual indent of {Item} relative to parent. Normally this will be
  // 1 for children with a parent as they are indented one level beyond there
  // parent. But items can be visually over-indented in which case this value
  // would be greater then 1.
  get indent(): number {
    const indent = this.getAttribute('indent');
    if (indent) {
      return parseInt(indent, 10);
    } else if (this.parent) {
      return 1;
    } else {
      return 0;
    }
  }
  set indent(indent: number) {
    if (indent < 1) { indent = 1; }

    const { previousSibling, nextSibling } = this;
    if (previousSibling) {
      assert(indent <= previousSibling.indent, 'item indent must be less then or equal to previousSibling indent');
    }

    if (nextSibling) {
      assert(indent >= nextSibling.indent, 'item indent must be greater then or equal to nextSibling indent');
    }

    this.setAttribute('indent', (this.parent && (indent === 1)) ? null : indent);
  }

  /*
  Section: Item Attributes
  */

  // Not used, except for in stylesheet-spec right now.
  get tagName(): string { return 'item'; }

  /*
  Not going to support nested elements for styling, makes invalidating to hard for now.
  parentNode: null
  Object.defineProperty @::, 'parentNode',
    get: -> @parent
  */

  // Public: Read-only key/value object of the attributes associated with this
  // {Item}.
  attributes: Record<string, string> | null = null;

  // Public: Read-only {Array} of this {Item}'s attribute names.
  get attributeNames(): string[] {
    if (this.attributes) {
      return Object.keys(this.attributes).sort();
    } else {
      return [];
    }
  }

  /*
  Section: Item Body Text
  */

  // Public: Body text as plain text {String}.
  get bodyString(): string {
    return this.body.string.toString();
  }
  set bodyString(text: string) {
    if (text == null) { text = ''; }
    this.replaceBodyRange(0, -1, text);
  }

  // Public: Body "content" text as plain text {String}. Excludes trailing tags
  // and leading syntax. For example used when displaying items to user's in
  // menus.
  get bodyContentString(): string {
    const range: Partial<Range> = {};
    if (this.bodyHighlightedAttributedString.getFirstOccuranceOfAttribute('content', null, range) != null) {
      return this.bodyString.substr(range.location!, range.length);
    } else {
      return this.bodyString;
    }
  }
  set bodyContentString(text: string) {
    if (text == null) { text = ''; }
    const range: Partial<Range> = {};
    if (this.bodyHighlightedAttributedString.getFirstOccuranceOfAttribute('content', null, range) != null) {
      this.replaceBodyRange(range.location!, range.length!, text);
    } else {
      this.bodyString = text;
    }
  }

  get bodyHTMLString(): string { return this.bodyAttributedString.toInlineBMLString(); }
  set bodyHTMLString(html: string) {
    this.bodyAttributedString = AttributedString.fromInlineBMLString(html)!;
  }

  // Public: Body text as immutable {AttributedString}. Do not modify this
  // AttributedString, instead use the other methods in this "Body Text"
  // section. They will both modify the string and create the appropriate
  // {Mutation} events needed to keep the outline valid.
  get bodyAttributedString(): AttributedString {
    if (this.isOutlineRoot) {
      return new AttributedString;
    }
    return this.body;
  }
  set bodyAttributedString(attributedText: AttributedString) {
    this.replaceBodyRange(0, -1, attributedText);
  }

  // Public: Syntax highlighted body text as immutable {AttributedString}.
  // Unlike `bodyAttributedString` this string contains attributes created by
  // syntax highlighting such as tag name and value ranges.
  //
  // Do not modify this AttributedString, instead use the other methods in this
  // "Body Text" section. They will both modify the string and create the
  // appropriate {Mutation} events needed to keep the outline valid.
  get bodyHighlightedAttributedString(): AttributedString {
    return this.bodyHighlighted != null ? this.bodyHighlighted : this.body;
  }

  // TODO(types): outline param — typed for real in the outline-cluster commit.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  constructor(outline: any, text?: string | AttributedString | null, id?: string | null, remappedIDCallback?: (oldID: string, newID: string, item: Item) => void) {
    this.id = outline.nextOutlineUniqueItemID(id);
    this.cachedBranchContentID = null;
    this.outline = outline;
    this.inOutline = false;
    this.hasBeenInOutline = false;
    this.bodyHighlighted = null;

    if (text instanceof AttributedString) {
      this.body = text;
    } else {
      this.body = new AttributedString(text);
    }

    outline.itemDidChangeBody(this, '');

    if (id !== this.id) {
      if (remappedIDCallback && id) {
        remappedIDCallback(id, this.id, this);
      }
    }
  }

  clearCachedBranchContentID(): void {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    let each: Item | null = this;
    while (each) {
      each.cachedBranchContentID = null;
      each = each.parent;
    }
  }

  /*
  Section: Clone
  */

  // Public: Clones this item.
  //
  // - `deep` (optional) defaults to true.
  //
  // Returns a duplicate {Item} with a new {::id}.
  clone(deep?: boolean, remappedIDCallback?: (oldID: string, newID: string, item: Item) => void): Item {
    return this.outline.cloneItem(this, deep, remappedIDCallback);
  }

  // Public: Determines if this item contains the given item.
  //
  // - `item` The {Item} to check for containment.
  //
  // Returns {Boolean}.
  contains(item: Item | null): boolean {
    let ancestor = item != null ? item.parent : undefined;
    while (ancestor) {
      if (ancestor === this) {
        return true;
      }
      ancestor = ancestor.parent;
    }
    return false;
  }

  // Public: Given an array of items determines and returns the common
  // ancestors of those items.
  //
  // - `items` {Array} of {Item}s.
  //
  // Returns a {Array} of common ancestor {Item}s.
  static getCommonAncestors(items: Item[]): Item[] {
    const commonAncestors: Item[] = [];
    const itemIDs: Record<string, boolean> = {};

    for (const each of items) {
      itemIDs[each.id] = true;
    }

    for (const each of items) {
      let p = each.parent;
      while (p && !itemIDs[p.id]) {
        p = p.parent;
      }
      if (!p) {
        commonAncestors.push(each);
      }
    }

    return commonAncestors;
  }

  // Build tree by processing items in order and builing structure based on
  // item depth. Build efficiently, single call to insertChildrenBefore for
  // each parent.
  static buildItemHiearchy(items: Item[], parentStack?: Item[]): Item[] {
    if (parentStack == null) { parentStack = []; }
    Item.removeItemsFromParents(items);

    // Sibling groups carry their shared parent/depth as expando properties
    // (preserved from the original CoffeeScript implementation).
    type SiblingGroup = Item[] & { parent?: Item; depth?: number };

    let roots: Item[] = [];
    const siblingsStack: SiblingGroup[] = [];

    const insertSiblings = function(siblings: SiblingGroup) {
      if (siblings.parent) {
        const parentDepth = siblings.parent.depth;
        const siblingsDepth = siblings.depth!;
        const siblingsIndent = siblingsDepth - parentDepth;
        for (const each of siblings) {
          each.indent = siblingsIndent;
        }
        siblings.parent.insertChildrenBefore(siblings, null, true);
      } else {
        roots = roots.concat(siblings);
      }
    };

    let siblings: SiblingGroup | undefined;
    for (const each of items) {
      const eachDepth = each.depth;

      while ((siblings = siblingsStack[siblingsStack.length - 1]) && (siblings.depth! > eachDepth)) {
        insertSiblings(siblings);
        siblingsStack.pop();
      }

      if (siblings && (siblings.depth === eachDepth)) {
        siblings.push(each);
      } else {
        let parent;
        while ((parent = parentStack[parentStack.length - 1]) && (parent.depth >= eachDepth)) {
          parentStack.pop();
        }

        const newGroup: SiblingGroup = [each];
        newGroup.parent = parent;
        newGroup.depth = eachDepth;
        siblingsStack.push(newGroup);
      }

      parentStack.push(each);
    }

    while (siblingsStack.length) {
      siblings = siblingsStack[siblingsStack.length - 1];
      insertSiblings(siblings);
      siblingsStack.pop();
    }

    return roots;
  }

  static flattenItemHiearchy(items: Item[], removeFromParents?: boolean): Item[] {
    if (removeFromParents == null) { removeFromParents = true; }
    const flattenedItems: Item[] = [];
    for (const each of items) {
      flattenedItems.push(each);
      if (each.hasChildren) {
        for (const eachDescendant of each.descendants) {
          flattenedItems.push(eachDescendant);
        }
      }
    }
    if (removeFromParents) {
      this.removeItemsFromParents(flattenedItems);
    }
    return flattenedItems;
  }

  // Removes items efficiently in minimal number of mutations. Assumes that
  // items are in continiguous outline order.
  static removeItemsFromParents(items: Item[]): void {
    let siblings: Item[] = [];
    let previous: Item | null = null;
    for (const each of items) {
      if (each.parent != null) {
        if (!previous || (previous.nextSibling === each)) {
          siblings.push(each);
        } else {
          if (siblings[0].parent != null) {
            siblings[0].parent.removeChildren(siblings);
          }
          siblings = [each];
        }
        previous = each;
      }
    }
    if (siblings.length) {
      if (siblings[0].parent != null) {
        siblings[0].parent.removeChildren(siblings);
      }
    }
  }

  static itemsWithAncestors(items: Item[]): Item[] {
    const ancestorsAndItems: Item[] = [];
    const addedIDs: Record<string, boolean> = {};
    for (const item of items) {
      const index = ancestorsAndItems.length;
      let each: Item | null = item;
      while (each) {
        if (addedIDs[each.id]) {
          // NOTE: The original CoffeeScript used `continue` here, which never
          // advanced `each` — an infinite loop whenever two items shared an
          // ancestor. This method has no callers; `break` is the evident
          // intent (an already-added ancestor implies its ancestors are too).
          break;
        } else {
          ancestorsAndItems.splice(index, 0, each);
          addedIDs[each.id] = true;
        }
        each = each.parent;
      }
    }
    return ancestorsAndItems;
  }

  // Public: Insert the new children before the referenced sibling in this
  // item's list of children. If referenceSibling isn't defined the new children are
  // inserted at the end. This method resets the indent of children to match
  // referenceSibling's indent or to 1.
  //
  // - `children` {Item} or {Array} of {Item}s to insert.
  // - `referenceSibling` (optional) The referenced sibling {Item} to insert before.
  insertChildrenBefore(children: Item | Item[], referenceSibling?: Item | null, maintainIndentHack?: boolean): void {
    let mutation;
    if (maintainIndentHack == null) { maintainIndentHack = false; }
    if (!Array.isArray(children)) {
      children = [children];
    }

    if (!children.length) {
      return;
    }

    const {
      isInOutline
    } = this;
    const {
      outline
    } = this;
    const generateMutation = this.hasBeenInOutline && !outline.disableMutationEvents;

    if (generateMutation) {
      outline.undoManager.beginUndoGrouping();
      outline.beginChanges();
    }

    Item.removeItemsFromParents(children);

    let previousSibling: Item | null;
    if (referenceSibling) {
      assert(referenceSibling.parent === this, 'referenceSibling must be child of this item');
      ({ previousSibling } = referenceSibling);
    } else {
      previousSibling = this.lastChild;
    }

    if (generateMutation) {
      mutation = Mutation.createChildrenMutation(this, children, [], previousSibling, referenceSibling ?? null);
      outline.willChange(mutation);
      outline.recordChange(mutation);
    }

    const childIndent = previousSibling?.indent ?? referenceSibling?.indent ?? 1;
    for (let i = 0; i < children.length; i++) {
      const each = children[i];
      assert(each.parent !== this, 'insert items must not already be children');
      assert(each.outline === this.outline, 'children must share same outline as parent');

      // Only want to set indent attribute if needed, otherwise want to allow it
      // to have default value (and not have to store in item attributes)
      if (!maintainIndentHack) {
        if (childIndent !== 1) {
          each.indent = childIndent;
        } else if (each.indent !== 0) {
          each.removeAttribute('indent');
        }
      }

      each.previousSibling = children[i - 1] ?? null;
      each.nextSibling = children[i + 1] ?? null;
      each.parent = this;
    }

    const firstChild = children[0];
    const lastChild = children[children.length - 1];

    firstChild.previousSibling = previousSibling;
    if (previousSibling != null) {
      previousSibling.nextSibling = firstChild;
    }
    lastChild.nextSibling = referenceSibling ?? null;
    if (referenceSibling != null) {
      referenceSibling.previousSibling = lastChild;
    }

    if (!firstChild.previousSibling) {
      this.firstChild = firstChild;
    }
    if (!lastChild.nextSibling) {
      this.lastChild = lastChild;
    }

    this.clearCachedBranchContentID();

    if (isInOutline) {
      for (const each of children) {
        each.isInOutline = true;
      }
    }

    if (generateMutation) {
      outline.didChange(mutation);
      outline.endChanges();
      outline.undoManager.endUndoGrouping();
    }

  }

  // Public: Append the new children to this item's list of children.
  //
  // - `children` {Item} or {Array} of {Item}s to append.
  appendChildren(children: Item | Item[]): void {
    this.insertChildrenBefore(children, null);
  }

  // Public: Remove the children from this item's list of children. When an
  // item is removed its the parent's {::depth} is added to the removed item's
  // {::indent}, preserving the removed items depth if needed later.
  //
  // - `children` {Item} or {Array} of child {Item}s to remove.
  removeChildren(children: Item | Item[]): void {
    let mutation;
    if (!Array.isArray(children)) {
      children = [children];
    }

    if (!children.length) {
      return;
    }

    const {
      outline
    } = this;
    const {
      undoManager
    } = outline;
    const generateMutation = this.hasBeenInOutline && !outline.disableMutationEvents;

    const firstChild = children[0];
    const lastChild = children[children.length - 1];
    const {
      previousSibling
    } = firstChild;
    const {
      nextSibling
    } = lastChild;

    if (generateMutation) {
      outline.beginChanges();
      outline.undoManager.beginUndoGrouping();
      mutation = Mutation.createChildrenMutation(this, [], children, previousSibling, nextSibling);
      outline.willChange(mutation);
      outline.recordChange(mutation);
    }

    if (previousSibling != null) {
      previousSibling.nextSibling = nextSibling;
    }
    if (nextSibling != null) {
      nextSibling.previousSibling = previousSibling;
    }

    if (firstChild === this.firstChild) {
      this.firstChild = nextSibling;
    }
    if (lastChild === this.lastChild) {
      this.lastChild = previousSibling;
    }

    const {
      depth
    } = this;
    for (const each of children) {
      assert(each.parent === this, 'removed items must be children of this item');
      const eachIndent = each.indent;
      each.isInOutline = false;
      each.nextSibling = null;
      each.previousSibling = null;
      each.parent = null;
      if (!undoManager.isUndoing && !undoManager.isRedoing) {
        each.indent = eachIndent + depth;
      }
    }

    this.clearCachedBranchContentID();

    if (generateMutation) {
      outline.didChange(mutation);
      outline.endChanges();
      outline.undoManager.endUndoGrouping();
    }

  }

  // Public: Remove this item from it's parent item if it has a parent.
  removeFromParent() {
    if (this.parent != null) {
      this.parent.removeChildren(this);
    }
  }

  // Public: Return {Boolean} `true` if this item has the given attribute.
  //
  // - `name` The {String} attribute name.
  hasAttribute(name: string): boolean {
    return ((this.attributes != null ? this.attributes[name] : undefined) != null);
  }

  // Public: Return the value of the given attribute. If the attribute does not
  // exist will return `null`. Attribute values are always stored as {String}s.
  // Use the `class` and `array` parameters to parse the string values to other
  // types before returning.
  //
  // - `name` The {String} attribute name.
  // - `clazz` (optional) Class ({Number} or {Date}) to parse string values to objects of given class.
  // - `array` (optional) {Boolean} true if should split comma separated string value to create an array.
  //
  // Returns attribute value.
  getAttribute(name: string): string | undefined;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAttribute(name: string, clazz: unknown, array?: boolean): any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAttribute(name: string, clazz?: unknown, array?: boolean): any {
    const value = this.attributes != null ? this.attributes[name] : undefined;
    if (value) {
      return Item.attributeValueStringToObject(value, clazz, array);
    }
    return value;
  }

  // Public: Adds a new attribute or changes the value of an existing
  // attribute. `id` is reserved and an exception is thrown if you try to set
  // it. Setting an attribute to `null` or `undefined` removes the attribute.
  // Generally all item attribute names should start with `data-` to avoid
  // conflict with built in attribute names.
  //
  // Attribute values are always stored as {String}s so they will stay
  // consistent through any serialization process. For example if you set an
  // attribute to the Number `1.0` when you {::getAttribute} the value is the
  // {String} `"1.0"`. See {::getAttribute} for options to automatically
  // convert the stored {String} back to a {Number} or {Date}.
  //
  // - `name` The {String} attribute name.
  // - `value` The new attribute value.
  setAttribute(name: string, value: unknown): void {
    let mutation;
    assert(name !== 'id', 'id is reserved attribute name');

    let valueString: string | null | undefined = value as string | null | undefined;
    if (value) {
      valueString = Item.objectToAttributeValueString(value);
    }

    const oldValue = this.getAttribute(name);

    if (valueString === oldValue) {
      return;
    }

    const {
      outline
    } = this;
    const {
      undoManager
    } = outline;
    const generateMutation = this.hasBeenInOutline && !outline.disableMutationEvents;

    if (generateMutation) {
      outline.undoManager.beginUndoGrouping();
      outline.beginChanges();
      mutation = Mutation.createAttributeMutation(this, name, oldValue);
      outline.willChange(mutation);
      outline.recordChange(mutation);
    }

    if (valueString != null) {
      if (!this.attributes) {
        this.attributes = {};
      }
      this.attributes[name] = valueString;
    } else {
      if (this.attributes) {
        delete this.attributes[name];
      }
    }

    undoManager.disableUndoRegistration();
    outline.itemDidChangeAttribute(this, name, valueString, oldValue);
    undoManager.enableUndoRegistration();

    if (generateMutation) {
      outline.didChange(mutation);
      outline.endChanges();
      outline.undoManager.endUndoGrouping();
    }

  }

  // Public: Removes an item attribute.
  //
  // - `name` The {String} attribute name.
  removeAttribute(name: string): void {
    if (this.hasAttribute(name)) {
      this.setAttribute(name, null);
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static attributeValueStringToObject(value: string, clazz?: unknown, array?: boolean): any {
    if (array) {
      const values = value.split(/\s*,\s*/);
      if (clazz) {
        return values.map((each) => Item.attributeValueStringToObject(each, clazz));
      }
      return values;
    } else {
      switch (clazz) {
        case Number: case 'Number':
          return parseFloat(value);
        case Boolean: case 'Boolean':
          if (value === 'true') {
            return true;
          } else {
            return false;
          }
        case Date: case 'Date':
          return DateTime.parse(value) ?? '';
        default:
          return value;
      }
    }
  }

  static objectToAttributeValueString(object: unknown): string {
    switch (typeof object) {
      case 'string':
        return object;
      case 'number': case 'boolean':
        return object.toString();
      default:
        if (object instanceof Date) {
          return object.toISOString();
        } else if (Array.isArray(object)) {
          return object.map((each) => Item.objectToAttributeValueString(each)).join(',');
        } else if (object) {
          return String(object);
        } else {
          return object as string;
        }
    }
  }

  bodyAttributedSubstringFromRange(location?: number | null, length?: number | null): AttributedString {
    return this.bodyAttributedString.attributedSubstringFromRange(location, length);
  }

  // Public: Returns an {Object} with keys for each attribute at the given
  // character characterIndex, and by reference the range over which the
  // attributes apply.
  //
  // - `characterIndex` The character index.
  // - `effectiveRange` (optional) {Object} whose `location` and `length`
  //    properties are set to effective range of the attributes.
  // - `longestEffectiveRange` (optional) {Object} whose `location` and `length`
  //    properties are set to longest effective range of the attributes.
  getBodyAttributesAtIndex(characterIndex: number, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): Record<string, unknown> {
    return this.bodyAttributedString.getAttributesAtIndex(characterIndex, effectiveRange, longestEffectiveRange);
  }

  // Public: Returns the value for an attribute with a given name of the
  // character at a given characterIndex, and by reference the range over which
  // the attribute applies.
  //
  // - `attribute` Attribute {String} name.
  // - `characterIndex` The character index.
  // - `effectiveRange` (optional) {Object} whose `location` and `length`
  //    properties are set to effective range of the attribute.
  // - `longestEffectiveRange` (optional) {Object} whose `location` and `length`
  //    properties are set to longest effective range of the attribute.
  getBodyAttributeAtIndex(attribute: string, characterIndex: number, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): unknown {
    return this.bodyAttributedString.getAttributeAtIndex(attribute, characterIndex, effectiveRange, longestEffectiveRange);
  }

  // Sets the attributes for the characters in the given range to the
  // given attributes. Replacing any existing attributes in the range.
  //
  // - `attributes` {Object} with keys and values for each attribute
  // - `location` Start character index.
  // - `length` Range length.
  setBodyAttributesInRange(attributes: RunAttributes, location: number, length: number): void {
    this.bodyAttributedString.setAttributesInRange(attributes, location, length);
    const changedText = this.bodyAttributedSubstringFromRange(location, length);
    changedText.setAttributesInRange(attributes, location, length);
    this.replaceBodyRange(location, length, changedText);
  }

  // Public: Adds an attribute to the characters in the given range.
  //
  // - `attribute` The {String} attribute name.
  // - `value` The attribute value.
  // - `location` Start character index.
  // - `length` Range length.
  addBodyAttributeInRange(attribute: string, value: unknown, location: number, length: number): void {
    const attributes: RunAttributes = {};
    attributes[attribute] = value;
    this.addBodyAttributesInRange(attributes, location, length);
  }

  // Public: Adds attributes to the characters in the given range.
  //
  // - `attributes` {Object} with keys and values for each attribute
  // - `location` Start index.
  // - `length` Range length.
  addBodyAttributesInRange(attributes: RunAttributes, location: number, length: number): void {
    for (const eachTagName in attributes) {
      assert(eachTagName === eachTagName.toLowerCase(), 'Tag Names Must be Lowercase');
    }
    const changedText = this.bodyAttributedSubstringFromRange(location, length);
    changedText.addAttributesInRange(attributes, 0, length);
    this.replaceBodyRange(location, length, changedText);
  }

  // Public: Removes the attribute from the given range.
  //
  // - `attribute` The {String} attribute name
  // - `location` Start character index.
  // - `length` Range length.
  removeBodyAttributeInRange(attribute: string, location: number, length: number): void {
    this.removeBodyAttributesInRange([attribute], location, length);
  }

  removeBodyAttributesInRange(attributes: string[], location: number, length: number): void {
    const changedText = this.bodyAttributedSubstringFromRange(location, length);
    for (const each of attributes) {
      changedText.removeAttributeInRange(each, 0, length);
    }
    this.replaceBodyRange(location, length, changedText);
  }

  insertLineBreakInBody(_index: number): void {}

  insertImageInBody(_index: number, _image: unknown): void {}

  // Public: Replace body text in the given range.
  //
  // - `location` Start character index.
  // - `length` Range length.
  // - `insertedText` {String} or {AttributedString}
  replaceBodyRange(location: number, length: number, insertedText: string | AttributedString): void {
    let insertedString, mutation;
    if (this.isOutlineRoot) {
      return;
    }

    if (insertedText instanceof AttributedString) {
      insertedString = insertedText.string;
    } else {
      insertedString = insertedText;
    }

    if ((length === 0) && (insertedString.length === 0)) {
      return;
    }

    const {
      outline
    } = this;
    const {
      undoManager
    } = outline;

    const {
      bodyAttributedString
    } = this;
    const oldBody = bodyAttributedString.getString();
    const generateMutation = this.hasBeenInOutline && !outline.disableMutationEvents;

    assert(insertedString.indexOf('\n') === -1, 'Item body text cannot contain newlines');
    assert((location + length) <= oldBody.length, 'Replace range end must not be greater then body text');

    if (generateMutation) {
      const replacedText = bodyAttributedString.attributedSubstringFromRange(location, length);
      if ((replacedText.length === 0) && (insertedText.length === 0)) {
        return;
      }
      outline.undoManager.beginUndoGrouping();
      mutation = Mutation.createBodyMutation(this, location, insertedString.length, replacedText);
      outline.beginChanges();
      outline.willChange(mutation);
      outline.recordChange(mutation);
    }

    bodyAttributedString.replaceRange(location, length, insertedText);
    this.bodyHighlighted = null;

    undoManager.disableUndoRegistration();
    outline.itemDidChangeBody(this, oldBody);
    undoManager.enableUndoRegistration();

    this.clearCachedBranchContentID();

    if (generateMutation) {
      outline.didChange(mutation);
      outline.endChanges();
      undoManager.endUndoGrouping();
    }

  }

  // Public: Append body text.
  //
  // - `text` {String} or {AttributedString}
  appendBody(text: string | AttributedString): void {
    this.replaceBodyRange(this.bodyString.length, 0, text);
  }

  addBodyHighlightAttributeInRange(attribute: string, value: unknown, index: number, length: number): void {
    if (!this.bodyHighlighted) {
      this.bodyHighlighted = this.bodyAttributedString.clone();
    }
    this.bodyHighlighted.addAttributeInRange(attribute, value, index, length);
  }

  addBodyHighlightAttributesInRange(attributes: RunAttributes, index: number, length: number): void {
    if (!this.bodyHighlighted) {
      this.bodyHighlighted = this.bodyAttributedString.clone();
    }
    this.bodyHighlighted.addAttributesInRange(attributes, index, length);
  }

  /*
  Section: Debug
  */

  // Extended: Returns debug string for this item and it's descendants.
  branchToString(depthString?: string): string {
    if (depthString == null) { depthString = ''; }
    let { indent } = this;

    while (indent) {
      depthString += '  ';
      indent--;
    }

    const results = [this.toString(depthString)];
    for (const each of this.children) {
      results.push(each.branchToString(depthString));
    }
    return results.join('\n');
  }

  // Extended: Returns debug string for this item.
  toString(depthString?: string): string {
    return (depthString || '') + '(' + this.id + ') ' + this.body.toString();
  }
}
