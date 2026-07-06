import { assert } from './util';

// Structural views of the Item/AttributedString surfaces Mutation touches.
// Item and AttributedString satisfy these once their own modules are typed;
// keeping them structural avoids importing upper layers from this leaf.
interface MutationTargetItem {
  id: string;
  hasChildren: boolean;
  descendants: MutationTargetItem[];
  setAttribute(name: string, value: unknown): void;
  replaceBodyRange(location: number, length: number, insertedText: MutationReplacedText | string): void;
  removeChildren(children: MutationTargetItem[]): void;
  insertChildrenBefore(children: MutationTargetItem[], nextSibling?: MutationTargetItem | null, suppressMutation?: boolean): void;
}

interface MutationReplacedText {
  length: number;
  copy(): MutationReplacedText;
  insertText(location: number, text: MutationReplacedText | string): void;
}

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
  target: MutationTargetItem;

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
  replacedText: MutationReplacedText | null = null;

  // Public: Read-only {Array} of child {Item}s added to the target.
  addedItems: MutationTargetItem[] | null = null;

  // Public: Read-only {Array} of child {Item}s removed from the target.
  removedItems: MutationTargetItem[] | null = null;

  // Public: Read-only previous sibling {Item} of the added or removed Items,
  // or null.
  previousSibling: MutationTargetItem | null = null;

  // Public: Read-only next sibling {Item} of the added or removed Items, or
  // null.
  nextSibling: MutationTargetItem | null = null;

  flattendedAddedItems: MutationTargetItem[] | null;
  flattenedRemovedItems: MutationTargetItem[] | null;

  // Public: Read-only {Number} length of replaced body text in the target
  // {Item}, or null.
  get replacedTextLength(): number {
    return this.replacedText!.length;
  }

  static createAttributeMutation(target: MutationTargetItem, attributeName: string, attributeOldValue: unknown): Mutation {
    assert(attributeName, 'Expect valid attribute name');
    const mutation = new Mutation(target, Mutation.ATTRIBUTE_CHANGED);
    mutation.attributeName = attributeName;
    mutation.attributeOldValue = attributeOldValue;
    return mutation;
  }

  static createBodyMutation(target: MutationTargetItem, insertedTextLocation: number, insertedTextLength: number, replacedText: MutationReplacedText | null): Mutation {
    assert((insertedTextLocation != null), 'Expect valid insertedTextLocation');
    assert((insertedTextLength != null), 'Expect valid insertedTextLength');
    const mutation = new Mutation(target, Mutation.BODY_CHANGED);
    mutation.insertedTextLocation = insertedTextLocation;
    mutation.insertedTextLength = insertedTextLength;
    mutation.replacedText = replacedText;
    return mutation;
  }

  static createChildrenMutation(target: MutationTargetItem, addedItems: MutationTargetItem[], removedItems: MutationTargetItem[], previousSibling: MutationTargetItem | null, nextSibling: MutationTargetItem | null): Mutation {
    assert((addedItems.length > 0) || (removedItems.length > 0), 'Children added or removed');
    const mutation = new Mutation(target, Mutation.CHILDREN_CHANGED);
    mutation.addedItems = (addedItems != null ? addedItems.slice() : undefined) || [];
    mutation.removedItems = (removedItems != null ? removedItems.slice() : undefined) || [];
    mutation.previousSibling = previousSibling;
    mutation.nextSibling = nextSibling;
    return mutation;
  }

  constructor(target: MutationTargetItem, type: MutationType) {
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
    mutation.replacedText = this.replacedText != null ? this.replacedText.copy() : null;
    mutation.addedItems = this.addedItems;
    mutation.removedItems = this.removedItems;
    mutation.previousSibling = this.previousSibling;
    mutation.nextSibling = this.nextSibling;
    return mutation;
  }

  getFlattendedAddedItems(): MutationTargetItem[] {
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

  getFlattendedRemovedItems(): MutationTargetItem[] {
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
