import { Outline } from '../outline';
import { Item } from '../item';
import type { AttributedString } from '../attributed-string';
import type { SerializationOptions, SerializationContext } from '../types';

/*
Serialization
*/

const beginSerialization = function(items: Item[], options: SerializationOptions, context: SerializationContext): void {
  const expandedItemIDsSet = new Set<string>();
  const serializedItems: { id: string; expanded: boolean }[] = [];

  const expandedItemIDs = options != null ? (options.expandedItemIDs as string[] | undefined) : undefined;
  if (expandedItemIDs) {
    for (const each of expandedItemIDs) {
      expandedItemIDsSet.add(each);
    }
  }

  let outline: Outline | null = null;
  for (const each of items) {
    if (outline == null) { ({
      outline
    } = each); }
    serializedItems.push({
      id: each.id,
      expanded: expandedItemIDsSet.has(each.id)
    });
  }
  context.json = JSON.stringify({
    outlineID: outline!.id,
    items: serializedItems
  });
};

const beginSerializeItem = function(_item: Item, _options: SerializationOptions, _context: SerializationContext): void {};

const serializeItemBody = function(_item: Item, _bodyAttributedString: AttributedString, _options: SerializationOptions, _context: SerializationContext): void {};

const endSerializeItem = function(_item: Item | undefined, _options: SerializationOptions, _context: SerializationContext): void {};

const endSerialization = (_options: SerializationOptions, context: SerializationContext): string => context.json;

/*
Deserialization
*/

// The outline param is unused here — item references resolve against their
// source outline.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const deserializeItems = function(json: string, _outline: any, _options: SerializationOptions): Item[] {
  const parsed = JSON.parse(json) as { outlineID: string; items: { id: string; expanded: boolean }[] };
  const items: Item[] & { loadOptions?: { expanded: string[] } } = [];
  const expandedItemIDs: string[] = [];
  // NOTE: Preserved from the original — loadOptions is attached to the local
  // `items` array, but the function returns getCommonAncestors' new array,
  // so it never reaches callers.
  items.loadOptions =
    {expanded: expandedItemIDs};
  const sourceOutline = Outline.getOutlineForID(parsed.outlineID);

  if (sourceOutline) {
    for (const each of parsed.items) {
      const item = sourceOutline.getItemForID(each.id);
      if (item) {
        items.push(item);
        if (each.expanded) {
          expandedItemIDs.push(each.id);
        }
      }
    }
  }

  return Item.getCommonAncestors(items);
};

export {
  beginSerialization,
  beginSerializeItem,
  serializeItemBody,
  endSerializeItem,
  endSerialization,
  deserializeItems
};
