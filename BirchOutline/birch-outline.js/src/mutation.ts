import { assert } from './util';
// Type-only imports of upper layers — erased at compile time, so this leaf
// stays free of runtime import cycles.
import type { Item } from './item';
import type { AttributedString } from './attributed-string';

export type MutationType = 'attribute' | 'body' | 'children';

// Public: A record of a single change in an {Item}.
//
// A new mutation is created to record each attribute set, body text change,
// and child item update. Use {Outline::onDidChange} to receive this mutation
// record so you can track what changes as an outline is edited.
export class Mutation {
  /*
  Section: Constants
  */

  // Public: ATTRIBUTE_CHANGED Mutation type constant.
  static ATTRIBUTE_CHANGED: MutationType = 'attribute';

  // Public: BODY_CHANGED Mutation type constant.
  static BODY_CHANGED: MutationType = 'body';

  // Public: CHILDREN_CHANGED Mutation type constant.
  static CHILDREN_CHANGED: MutationType = 'children';

  /*
  Section: Attribute
  */

  // Public: Read-only {Item} target of the mutation.
  target: Item;

  // Public: Read-only type of change. {Mutation.ATTRIBUTE_CHANGED},
  // {Mutation.BODY_CHANGED}, or {Mutation.CHILDREN_CHANGED}.
  type: MutationType;

  // Public: Read-only name of changed attribute in the target {Item}, or null.
  attributeName: string | null = null;

  // Public: Read-only previous value of changed attribute in the target
  // {Item}, or null.
  attributeOldValue: unknown = null;

  // Preserved expando from the original code: only ever copied, never set.
  attributeNewValue: unknown = undefined;

  // Public: Read-only value of the body text location where the insert started
  // in the target {Item}, or null.
  insertedTextLocation: number | null = null;

  // Public: Read-only {Number} length of the inserted body text in the target
  // {Item}, or null.
  insertedTextLength: number | null = null;

  // Public: Read-only {AttributedString} of replaced body text in the target
  // {Item}, or null.
  replacedText: AttributedString | null = null;

  // Public: Read-only {Array} of child {Item}s added to the target.
  addedItems: Item[] | null = null;

  // Public: Read-only {Array} of child {Item}s removed from the target.
  removedItems: Item[] | null = null;

  // Public: Read-only previous sibling {Item} of the added or removed Items,
  // or null.
  previousSibling: Item | null = null;

  // Public: Read-only next sibling {Item} of the added or removed Items, or
  // null.
  nextSibling: Item | null = null;

  flattendedAddedItems: Item[] | null;
  flattenedRemovedItems: Item[] | null;

  // Public: Read-only {Number} length of replaced body text in the target
  // {Item}, or null.
  get replacedTextLength(): number {
    return this.replacedText!.length;
  }

  static createAttributeMutation(target: Item, attributeName: string, attributeOldValue: unknown): Mutation {
    assert(attributeName, 'Expect valid attribute name');
    const mutation = new Mutation(target, Mutation.ATTRIBUTE_CHANGED);
    mutation.attributeName = attributeName;
    mutation.attributeOldValue = attributeOldValue;
    return mutation;
  }

  static createBodyMutation(target: Item, insertedTextLocation: number, insertedTextLength: number, replacedText: AttributedString | null): Mutation {
    assert((insertedTextLocation != null), 'Expect valid insertedTextLocation');
    assert((insertedTextLength != null), 'Expect valid insertedTextLength');
    const mutation = new Mutation(target, Mutation.BODY_CHANGED);
    mutation.insertedTextLocation = insertedTextLocation;
    mutation.insertedTextLength = insertedTextLength;
    mutation.replacedText = replacedText;
    return mutation;
  }

  static createChildrenMutation(target: Item, addedItems: Item[], removedItems: Item[], previousSibling: Item | null, nextSibling: Item | null): Mutation {
    assert((addedItems.length > 0) || (removedItems.length > 0), 'Children added or removed');
    const mutation = new Mutation(target, Mutation.CHILDREN_CHANGED);
    mutation.addedItems = (addedItems != null ? addedItems.slice() : undefined) || [];
    mutation.removedItems = (removedItems != null ? removedItems.slice() : undefined) || [];
    mutation.previousSibling = previousSibling;
    mutation.nextSibling = nextSibling;
    return mutation;
  }

  constructor(target: Item, type: MutationType) {
    this.target = target;
    this.type = type;
    this.flattendedAddedItems = null;
    this.flattenedRemovedItems = null;
  }

  copy(): Mutation {
    const mutation = new Mutation(this.target, this.type);
    mutation.attributeName = this.attributeName;
    mutation.attributeNewValue = this.attributeNewValue;
    mutation.attributeOldValue = this.attributeOldValue;
    mutation.insertedTextLocation = this.insertedTextLocation;
    mutation.insertedTextLength = this.insertedTextLength;
    // NOTE: The original called `replacedText.copy()`, a method
    // AttributedString has never had (it would throw). Mutation#copy has no
    // callers; `clone()` is the evident intent.
    mutation.replacedText = this.replacedText != null ? this.replacedText.clone() : null;
    mutation.addedItems = this.addedItems;
    mutation.removedItems = this.removedItems;
    mutation.previousSibling = this.previousSibling;
    mutation.nextSibling = this.nextSibling;
    return mutation;
  }

  getFlattendedAddedItems(): Item[] {
    if (!this.flattendedAddedItems) {
      this.flattendedAddedItems = [];
      for (const each of this.addedItems!) {
        this.flattendedAddedItems.push(each);
        if (each.hasChildren) {
          for (const eachDescendant of each.descendants) {
            this.flattendedAddedItems.push(eachDescendant);
          }
        }
      }
    }
    return this.flattendedAddedItems;
  }

  getFlattendedAddedItemIDs(): string[] {
    return this.getFlattendedAddedItems().map((each) => each.id);
  }

  getFlattendedRemovedItems(): Item[] {
    if (!this.flattenedRemovedItems) {
      this.flattenedRemovedItems = [];
      for (const each of this.removedItems!) {
        this.flattenedRemovedItems.push(each);
        if (each.hasChildren) {
          for (const eachDescendant of each.descendants) {
            this.flattenedRemovedItems.push(eachDescendant);
          }
        }
      }
    }
    return this.flattenedRemovedItems;
  }

  getFlattendedRemovedItemIDs(): string[] {
    return this.getFlattendedRemovedItems().map((each) => each.id);
  }

  performUndoOperation(): void {
    switch (this.type) {
      case Mutation.ATTRIBUTE_CHANGED:
        return this.target.setAttribute(this.attributeName!, this.attributeOldValue);

      case Mutation.BODY_CHANGED:
        return this.target.replaceBodyRange(this.insertedTextLocation!, this.insertedTextLength!, this.replacedText!);

      case Mutation.CHILDREN_CHANGED:
        if (this.addedItems!.length) {
          this.target.removeChildren(this.addedItems!);
        }

        if (this.removedItems!.length) {
          return this.target.insertChildrenBefore(this.removedItems!, this.nextSibling, true);
        }
        break;
    }
  }

  coalesce(operation: unknown): boolean {
    if (!(operation instanceof Mutation)) { return false; }
    if (this.target !== operation.target) { return false; }
    if (this.type !== operation.type) { return false; }
    if (this.type !== Mutation.BODY_CHANGED) { return false; }

    const thisInsertedTextLocation = this.insertedTextLocation!;
    const thisInsertLength = this.insertedTextLength!;
    const thisInsertEnd = thisInsertedTextLocation + thisInsertLength;

    const newInsertedTextLocation = operation.insertedTextLocation!;
    const newInsertedTextLength = operation.insertedTextLength!;
    const newReplaceLength = operation.replacedText!.length;
    const newReplaceEnd = newInsertedTextLocation + newReplaceLength;

    const singleInsertAtEnd = (newInsertedTextLocation === thisInsertEnd) && (newInsertedTextLength === 1) && (newReplaceLength === 0);
    const singleDeleteFromEnd = (newReplaceEnd === thisInsertEnd) && (newInsertedTextLength === 0) && (newReplaceLength === 1);

    if (singleInsertAtEnd) {
      this.insertedTextLength!++;
      return true;
    } else if (singleDeleteFromEnd) {
      if (newInsertedTextLocation < thisInsertedTextLocation) {
        this.replacedText!.insertText(0, operation.replacedText!);
        this.insertedTextLocation!--;
      } else {
        this.insertedTextLength!--;
      }
      return true;
    } else {
      return false;
    }
  }
}
