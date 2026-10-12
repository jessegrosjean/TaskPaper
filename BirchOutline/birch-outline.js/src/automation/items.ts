import { Item } from '../item';
import { ItemPath } from '../item-path';
import { ItemSerializer } from '../item-serializer';
import type { Outline } from '../outline';
import { encodesAttributeName, tagWordRegexString } from '../serializations/taskpaper/tags';
import { AutomationError, ErrorCode } from './errors';
import type { AutomationContext, OutlineContext } from './registry';
import type { Schema } from './schema';

// Item references, selections, destinations and snapshots shared by the
// automation methods.
//
// An item ref is one of:
// - an item id, valid while the document stays loaded;
// - an item path starting with `/`, which must match exactly one item;
// - a symbol such as `@selection`, resolved by hosts with an editor;
// - `{id, path}`, resolved by id first and by path when the id is gone.

export type ItemType = 'project' | 'task' | 'note';

export type ItemRef = string | { id?: string; path?: string };

export interface ItemSnapshot {
  id: string;
  path?: string;
  type: ItemType;
  text: string;
  body: string;
  tags: Record<string, string>;
  depth: number;
  parent?: string;
  childCount: number;
  children?: ItemSnapshot[];
}

export interface SnapshotOptions {
  branches?: boolean;
}

export interface SelectionParams {
  items?: ItemRef[];
  query?: string;
}

export interface DestinationParams {
  parent?: ItemRef;
  position?: 'first' | 'last';
  before?: ItemRef;
  after?: ItemRef;
}

export interface Destination {
  parent: Item;
  nextSibling: Item | null;
}

/*
Section: Schemas
*/

export const itemRefSchema: Schema = {
  anyOf: [
    { type: 'string', minLength: 1 },
    {
      type: 'object',
      properties: { id: { type: 'string' }, path: { type: 'string' } },
      additionalProperties: false,
    },
  ],
  description: 'Item id, item path starting with "/" that matches one item, "@selection"/"@focused" (app only), or {id, path} with path used when id is gone.',
};

export const selectionProperties: Record<string, Schema> = {
  items: { type: 'array', items: itemRefSchema, description: 'Items to act on. Pass items or query, not both.' },
  query: { type: 'string', description: 'Item path selecting the items to act on. Pass items or query, not both.' },
};

export const destinationProperties: Record<string, Schema> = {
  parent: { ...itemRefSchema, description: 'New parent item. Defaults to the top level.' },
  position: { type: 'string', enum: ['first', 'last'], description: 'Place among parent\'s children. Defaults to last.' },
  before: { ...itemRefSchema, description: 'Insert before this item instead of using parent/position.' },
  after: { ...itemRefSchema, description: 'Insert after this item instead of using parent/position.' },
};

export const branchesProperty: Schema = {
  type: 'boolean',
  description: 'Include each item\'s descendants as nested children.',
};

export const itemSnapshotSchema: Schema = {
  type: 'object',
  description: 'An item. `id` is valid while the document stays open; `path`, when present, is an item path that matches only this item and survives reloads.',
  properties: {
    id: { type: 'string' },
    path: { type: 'string' },
    type: { type: 'string', enum: ['project', 'task', 'note'] },
    text: { type: 'string', description: 'Text without type syntax and trailing tags.' },
    body: { type: 'string', description: 'Full line text in TaskPaper format.' },
    tags: { type: 'object', additionalProperties: { type: 'string' }, description: 'Tag names (without @) to values; "" when a tag has no value.' },
    depth: { type: 'integer', description: '1 for top-level items.' },
    parent: { type: 'string', description: 'Parent item id; absent for top-level items.' },
    childCount: { type: 'integer' },
    children: { type: 'array', description: 'Present when branches is requested.' },
  },
};

export const itemsResultSchema: Schema = {
  type: 'object',
  properties: { items: { type: 'array', items: itemSnapshotSchema } },
};

/*
Section: Snapshots
*/

export function itemType(item: Item): ItemType {
  const type = item.getAttribute('data-type');
  return (type === 'project' || type === 'task') ? type : 'note';
}

export function itemTags(item: Item): Record<string, string> {
  const tags: Record<string, string> = {};
  for (const each of item.attributeNames) {
    if (encodesAttributeName(each)) {
      tags[each.slice(5)] = item.getAttribute(each) ?? '';
    }
  }
  return tags;
}

function quoteItemPathString(string: string): string {
  return '"' + string.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
}

// An item path that matches only this item and doesn't depend on item ids, so
// it survives reloads. Each segment is the item's full text, which must be
// unique among its siblings. Undefined when no such path exists.
export function stablePath(item: Item): string | undefined {
  const segments: string[] = [];
  let each: Item = item;
  while (each.parent) {
    const text = each.bodyContentString.trim();
    // eslint-disable-next-line no-control-regex
    if (!text || /[\x00-\x1f\x7f]/.test(text)) {
      return undefined;
    }
    const lowercase = text.toLowerCase();
    let sibling = each.parent.firstChild;
    while (sibling) {
      if ((sibling !== each) && (sibling.bodyString.toLowerCase().indexOf(lowercase) !== -1)) {
        return undefined;
      }
      sibling = sibling.nextSibling;
    }
    segments.push(quoteItemPathString(text));
    each = each.parent;
  }
  return '/' + segments.reverse().join('/');
}

export function snapshot(item: Item, options: SnapshotOptions = {}): ItemSnapshot {
  const result: ItemSnapshot = {
    id: item.id,
    type: itemType(item),
    text: item.bodyContentString,
    body: item.bodyString,
    tags: itemTags(item),
    depth: item.depth,
    childCount: 0,
  };
  const path = stablePath(item);
  if (path) {
    result.path = path;
  }
  if (item.parent && !item.parent.isOutlineRoot) {
    result.parent = item.parent.id;
  }
  let child = item.firstChild;
  while (child) {
    result.childCount++;
    child = child.nextSibling;
  }
  if (options.branches) {
    result.children = item.children.map((each) => snapshot(each, options));
  }
  return result;
}

/*
Section: Queries
*/

export function itemPathTypes(outline: Outline): Record<string, unknown> | undefined {
  return ItemSerializer.getSerializationsForType(outline.type)[0].itemPathTypes;
}

// Throws InvalidQuery for item paths that don't parse. Evaluating an invalid
// path silently matches nothing, which hides mistakes from scripts.
export function checkQuery(query: string, outline?: Outline): void {
  const types = outline ? itemPathTypes(outline) : { project: true, task: true, note: true };
  const { error } = ItemPath.parse(query, undefined, types);
  if (error) {
    throw new AutomationError(ErrorCode.InvalidQuery, `Invalid item path "${query}": ${(error as Error).message}`, queryErrorData(error));
  }
}

export function queryErrorData(error: unknown): { offset: number; line: number; column: number } | undefined {
  const start = (error as { location?: { start?: { offset: number; line: number; column: number } } }).location?.start;
  return start ? { offset: start.offset, line: start.line, column: start.column } : undefined;
}

export function evaluateQuery(query: string, outline: Outline): Item[] {
  checkQuery(query, outline);
  return outline.evaluateItemPath(query);
}

/*
Section: Resolving Refs
*/

function describeRef(ref: ItemRef): string {
  return typeof ref === 'string' ? ref : JSON.stringify(ref);
}

function resolvePath(path: string, outline: Outline, ref: ItemRef): Item {
  const matches = evaluateQuery(path, outline);
  if (matches.length === 0) {
    throw new AutomationError(ErrorCode.ItemNotFound, `No item matches ${describeRef(ref)}`);
  } else if (matches.length > 1) {
    throw new AutomationError(ErrorCode.AmbiguousItem, `${matches.length} items match ${describeRef(ref)}; use an id or a more specific path`);
  }
  return matches[0];
}

function liveItem(id: string, outline: Outline): Item | undefined {
  const item = outline.getItemForID(id);
  return item && item.isInOutline ? item : undefined;
}

// Resolves a ref to items. Only symbols can resolve to more than one.
export function resolveRef(ref: ItemRef, context: OutlineContext): Item[] {
  const { outline } = context;
  if (typeof ref === 'string') {
    if (ref.startsWith('@')) {
      const items = context.resolveSymbol?.(ref);
      if (!items) {
        throw new AutomationError(ErrorCode.Unsupported, `${ref} is only available when TaskPaper's editor is the target`);
      }
      return items;
    } else if (ref.startsWith('/')) {
      return [resolvePath(ref, outline, ref)];
    } else {
      const item = liveItem(ref, outline);
      if (!item) {
        throw new AutomationError(ErrorCode.ItemNotFound, `No item with id ${ref}; ids change when a document is reopened, so find the item again`);
      }
      return [item];
    }
  } else {
    const item = ref.id != null ? liveItem(ref.id, outline) : undefined;
    if (item) {
      return [item];
    } else if (ref.path) {
      return [resolvePath(ref.path, outline, ref)];
    } else {
      throw new AutomationError(ErrorCode.ItemNotFound, `No item matches ${describeRef(ref)}`);
    }
  }
}

export function resolveOne(ref: ItemRef, context: OutlineContext, name: string): Item {
  const items = resolveRef(ref, context);
  if (items.length !== 1) {
    throw new AutomationError(ErrorCode.InvalidParams, `${name} must name exactly one item, but ${describeRef(ref)} names ${items.length}`);
  }
  return items[0];
}

// The items named by `items` or `query`, without duplicates and without the
// outline root.
export function resolveSelection(params: SelectionParams, context: OutlineContext): Item[] {
  const { items, query } = params;
  if (items != null && query != null) {
    throw new AutomationError(ErrorCode.InvalidParams, 'Pass items or query, not both');
  } else if (items == null && query == null) {
    throw new AutomationError(ErrorCode.InvalidParams, 'Pass items or query');
  }

  let resolved: Item[];
  if (query != null) {
    resolved = evaluateQuery(query, context.outline);
  } else {
    resolved = [];
    for (const each of items!) {
      resolved.push(...resolveRef(each, context));
    }
  }

  const seen = new Set<string>();
  return resolved.filter((each) => {
    if (each.isOutlineRoot || seen.has(each.id)) {
      return false;
    }
    seen.add(each.id);
    return true;
  });
}

export function resolveDestination(params: DestinationParams, context: OutlineContext): Destination {
  const { parent, position, before, after } = params;
  const anchors = [before, after].filter((each) => each != null).length;
  if (anchors > 1 || (anchors === 1 && (parent != null || position != null))) {
    throw new AutomationError(ErrorCode.InvalidParams, 'Pass before, after, or parent/position, not a combination');
  }

  if (before != null || after != null) {
    const anchor = resolveOne((before ?? after)!, context, before != null ? 'before' : 'after');
    if (anchor.isOutlineRoot) {
      throw new AutomationError(ErrorCode.InvalidParams, 'Cannot insert before or after the outline root');
    }
    return { parent: anchor.parent!, nextSibling: before != null ? anchor : anchor.nextSibling };
  }

  const parentItem = parent != null ? resolveOne(parent, context, 'parent') : context.outline.root;
  return { parent: parentItem, nextSibling: position === 'first' ? parentItem.firstChild : trailingBlankLines(parentItem) };
}

// The first of parent's trailing empty, childless items, so items added
// "last" go before them. A file ending in a newline loads with one.
function trailingBlankLines(parent: Item): Item | null {
  let first: Item | null = null;
  let each = parent.lastChild;
  while (each && !each.hasChildren && each.bodyString === '') {
    first = each;
    each = each.previousSibling;
  }
  return first;
}

// Sorts items into outline order.
export function inOutlineOrder(items: Item[], outline: Outline): Item[] {
  const order = new Map<string, number>();
  outline.root.descendants.forEach((each, index) => order.set(each.id, index));
  return items.slice().sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
}

// Branch roots of items: items with no ancestor among the others, in
// outline order.
export function branchRoots(items: Item[], outline: Outline): Item[] {
  return inOutlineOrder(Item.getCommonAncestors(items), outline);
}

/*
Section: Tags
*/

const tagNameRegex = new RegExp(`^${tagWordRegexString}$`);
const reservedTagNames = new Set(['id', 'type', 'text']);

// Validates a tag name (with or without its leading @) and returns its
// attribute name.
export function tagAttributeName(name: string): string {
  const tag = name.startsWith('@') ? name.slice(1) : name;
  if (!tag || !tagNameRegex.test(tag)) {
    throw new AutomationError(ErrorCode.InvalidParams, `Invalid tag name "${name}"`);
  }
  if (reservedTagNames.has(tag)) {
    throw new AutomationError(ErrorCode.InvalidParams, `@${tag} is reserved and can't be used as a tag${tag === 'type' ? '; use the type param' : ''}`);
  }
  return `data-${tag}`;
}

export function doneValue(context: AutomationContext): string {
  if (!context.preferences?.includeDateWhenTaggingDone) {
    return '';
  }
  const now = context.now ?? new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
