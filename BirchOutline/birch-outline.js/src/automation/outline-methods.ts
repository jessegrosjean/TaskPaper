import { Item } from '../item';
import { ItemPath } from '../item-path';
import { Outline } from '../outline';
import { DateTime } from '../date-time';
import { encodesAttributeName } from '../serializations/taskpaper/tags';
import { archiveDone } from './archive';
import { itemPathCookbook, itemPathExamples } from './cookbook';
import { AutomationError, ErrorCode } from './errors';
import {
  branchesProperty,
  branchRoots,
  destinationProperties,
  doneValue,
  evaluateQuery,
  inOutlineOrder,
  itemPathTypes,
  itemSnapshotSchema,
  itemsResultSchema,
  itemType,
  queryErrorData,
  resolveDestination,
  resolveSelection,
  selectionProperties,
  snapshot,
  tagAttributeName,
} from './items';
import type { DestinationParams, ItemType, SelectionParams } from './items';
import { register } from './registry';
import type { AutomationContext, OutlineContext } from './registry';

const itemTypeSchema = { type: 'string', enum: ['project', 'task', 'note'] } as const;

function rejectNewlines(name: string, value: string | undefined): void {
  if (value != null && /[\n\r]/.test(value)) {
    throw new AutomationError(ErrorCode.InvalidParams, `${name} must be a single line; use items.create to add items`);
  }
}

function uniqueItems(items: Item[]): Item[] {
  const seen = new Set<string>();
  return items.filter((each) => {
    if (each.isOutlineRoot || seen.has(each.id)) {
      return false;
    }
    seen.add(each.id);
    return true;
  });
}

/*
Section: Outline
*/

register<Record<string, never>, OutlineContext>({
  name: 'outline.getText',
  description: 'Get the whole document as TaskPaper text.',
  scope: 'outline',
  params: { type: 'object', properties: {}, additionalProperties: false },
  result: { type: 'object', properties: { text: { type: 'string' } } },
  run(_params, { outline }) {
    return { text: outline.serialize() };
  },
});

register<{ text: string }, OutlineContext>({
  name: 'outline.setText',
  description: 'Replace the whole document with TaskPaper text. Undoable; all item ids change.',
  scope: 'outline',
  mutates: true,
  params: {
    type: 'object',
    properties: { text: { type: 'string', description: 'TaskPaper text.' } },
    required: ['text'],
    additionalProperties: false,
  },
  run({ text }, { outline }) {
    const items = outline.deserializeItems(text);
    if (!items) {
      throw new AutomationError(ErrorCode.InvalidParams, 'text could not be read as TaskPaper');
    }
    outline.root.removeChildren(outline.root.children);
    outline.root.appendChildren(items);
    return {};
  },
});

register<Record<string, never>, OutlineContext>({
  name: 'outline.archiveDone',
  description: 'Move @done items into the "Archive:" project, creating it if needed. Follows the app\'s archive preferences.',
  scope: 'outline',
  mutates: true,
  params: { type: 'object', properties: {}, additionalProperties: false },
  result: { type: 'object', properties: { count: { type: 'integer', description: 'Archived branches.' } } },
  run(_params, { outline, preferences }) {
    const archived = archiveDone(outline, {
      removeExtraTags: preferences?.removeExtraTagsWhenArchivingDone,
      addProjectTag: preferences?.includeProjectWhenArchivingDone,
    });
    return { count: archived.length };
  },
});

register<Record<string, never>, OutlineContext>({
  name: 'tags.list',
  description: 'List the tags used in the document with their distinct values.',
  scope: 'outline',
  params: { type: 'object', properties: {}, additionalProperties: false },
  result: {
    type: 'object',
    properties: {
      tags: {
        type: 'array',
        items: {
          type: 'object',
          properties: { name: { type: 'string' }, values: { type: 'array', items: { type: 'string' } } },
        },
      },
    },
  },
  run(_params, { outline }) {
    const tags = outline.getTagAttributeNamesToValues()
      .filter(([name]) => encodesAttributeName(name))
      .map(([name, values]) => ({
        name: name.slice(5),
        values: Array.from(values).map((each) => String(each)).filter((each) => each.length > 0).sort(),
      }));
    return { tags };
  },
});

/*
Section: Reading Items
*/

interface FindParams {
  query?: string;
  type?: ItemType;
  tag?: string;
  text?: string;
  done?: boolean;
  limit?: number;
  branches?: boolean;
}

register<FindParams, OutlineContext>({
  name: 'items.find',
  description: 'Find items with an item path and optional filters. Call itemPath.check without a query for item path syntax.',
  scope: 'outline',
  params: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Item path. Defaults to all items ("//*").' },
      type: { ...itemTypeSchema, description: 'Only items of this type.' },
      tag: { type: 'string', description: 'Only items with this tag (name with or without @).' },
      text: { type: 'string', description: 'Only items whose text contains this, ignoring case.' },
      done: { type: 'boolean', description: 'Only items with (true) or without (false) @done.' },
      limit: { type: 'integer', minimum: 0, description: 'Maximum items to return. Defaults to 200.' },
      branches: branchesProperty,
    },
    additionalProperties: false,
  },
  result: {
    type: 'object',
    properties: {
      items: { type: 'array', items: itemSnapshotSchema },
      total: { type: 'integer', description: 'Matches before limit.' },
    },
  },
  run(params, { outline }) {
    let items = evaluateQuery(params.query ?? '//*', outline);
    if (params.type != null) {
      items = items.filter((each) => itemType(each) === params.type);
    }
    if (params.tag != null) {
      const attribute = tagAttributeName(params.tag);
      items = items.filter((each) => each.hasAttribute(attribute));
    }
    if (params.text != null) {
      const text = params.text.toLowerCase();
      items = items.filter((each) => each.bodyContentString.toLowerCase().indexOf(text) !== -1);
    }
    if (params.done != null) {
      items = items.filter((each) => each.hasAttribute('data-done') === params.done);
    }
    items = uniqueItems(items);
    const total = items.length;
    const limited = items.slice(0, params.limit ?? 200);
    return { items: limited.map((each) => snapshot(each, params)), total };
  },
});

interface GetParams extends SelectionParams {
  relation?: 'self' | 'children' | 'descendants' | 'ancestors' | 'parent' | 'project';
  limit?: number;
  branches?: boolean;
}

register<GetParams, OutlineContext>({
  name: 'items.get',
  description: 'Get items by reference, or items related to them.',
  scope: 'outline',
  params: {
    type: 'object',
    properties: {
      ...selectionProperties,
      relation: {
        type: 'string',
        enum: ['self', 'children', 'descendants', 'ancestors', 'parent', 'project'],
        description: 'Return these relatives instead of the items themselves. "project" is the nearest containing project.',
      },
      limit: { type: 'integer', minimum: 0, description: 'Maximum items to return.' },
      branches: branchesProperty,
    },
    additionalProperties: false,
  },
  result: itemsResultSchema,
  run(params, context) {
    const selected = resolveSelection(params, context);
    let items: Item[] = [];
    switch (params.relation ?? 'self') {
      case 'self':
        items = selected;
        break;
      case 'children':
        items = selected.flatMap((each) => each.children);
        break;
      case 'descendants':
        items = selected.flatMap((each) => each.descendants);
        break;
      case 'ancestors':
        items = selected.flatMap((each) => each.ancestors);
        break;
      case 'parent':
        items = selected.map((each) => each.parent!);
        break;
      case 'project':
        for (const each of selected) {
          const project = each.ancestors.reverse().find((ancestor) => itemType(ancestor) === 'project');
          if (project) {
            items.push(project);
          }
        }
        break;
    }
    items = uniqueItems(items);
    if (params.limit != null) {
      items = items.slice(0, params.limit);
    }
    return { items: items.map((each) => snapshot(each, params)) };
  },
});

/*
Section: Changing Items
*/

interface CreateParams extends DestinationParams {
  text: string;
}

register<CreateParams, OutlineContext>({
  name: 'items.create',
  description: 'Add items from TaskPaper text: "- " starts a task, a trailing ":" makes a project, @tags are parsed, tab indentation nests. Returns the top-level created items.',
  scope: 'outline',
  mutates: true,
  params: {
    type: 'object',
    properties: {
      text: { type: 'string', description: 'TaskPaper text. Each line becomes an item.' },
      ...destinationProperties,
    },
    required: ['text'],
    additionalProperties: false,
  },
  result: itemsResultSchema,
  run(params, context) {
    const destination = resolveDestination(params, context);
    const items = deserializeText(params.text, context.outline);
    destination.parent.insertChildrenBefore(items, destination.nextSibling);
    return { items: items.map((each) => snapshot(each)) };
  },
});

register<{ text: string }, OutlineContext>({
  name: 'items.addToInbox',
  description: 'Add items from TaskPaper text to the end of the "Inbox:" project, creating it at the top of the document if needed. Returns the top-level created items.',
  scope: 'outline',
  mutates: true,
  params: {
    type: 'object',
    properties: {
      text: { type: 'string', description: 'TaskPaper text. Each line becomes an item.' },
    },
    required: ['text'],
    additionalProperties: false,
  },
  result: itemsResultSchema,
  run(params, context) {
    const { outline } = context;
    const items = deserializeText(params.text, outline);
    outline.groupUndoAndChanges(() => {
      let inbox = outline.root.descendants.find((each) => itemType(each) === 'project' && each.bodyContentString === 'Inbox');
      if (!inbox) {
        inbox = outline.createItem('Inbox:');
        outline.root.insertChildrenBefore([inbox], outline.root.firstChild);
      }
      const destination = resolveDestination({ parent: inbox.id }, context);
      destination.parent.insertChildrenBefore(items, destination.nextSibling);
    });
    return { items: items.map((each) => snapshot(each)) };
  },
});

function deserializeText(text: string, outline: Outline): Item[] {
  text = text.replace(/[\r\n]+$/, '');
  if (!text.trim()) {
    throw new AutomationError(ErrorCode.InvalidParams, 'text must not be empty');
  }
  const items = outline.deserializeItems(text);
  if (!items || !items.length) {
    throw new AutomationError(ErrorCode.InvalidParams, 'text could not be read as TaskPaper');
  }
  return items;
}

interface UpdateParams extends SelectionParams {
  body?: string;
  text?: string;
  prependText?: string;
  appendText?: string;
  type?: ItemType;
  setTags?: Record<string, string>;
  removeTags?: string[];
  toggleTags?: string[];
  clearTags?: boolean;
  done?: boolean | 'toggle';
}

register<UpdateParams, OutlineContext>({
  name: 'items.update',
  description: 'Change items\' text, type, tags or done state. Changes apply in parameter order: body, text, prependText, appendText, type, clearTags, setTags, removeTags, toggleTags, done.',
  scope: 'outline',
  mutates: true,
  params: {
    type: 'object',
    properties: {
      ...selectionProperties,
      body: { type: 'string', description: 'Replace the full line, including type syntax and tags.' },
      text: { type: 'string', description: 'Replace the text, keeping type syntax and trailing tags.' },
      prependText: { type: 'string', description: 'Insert at the start of the text.' },
      appendText: { type: 'string', description: 'Insert at the end of the text, before trailing tags.' },
      type: { ...itemTypeSchema, description: 'Change the item type.' },
      setTags: {
        type: 'object',
        additionalProperties: { type: 'string' },
        description: 'Tags to add or change, as name to value. Use "" for a tag without a value.',
      },
      removeTags: { type: 'array', items: { type: 'string' }, description: 'Tag names to remove.' },
      toggleTags: {
        type: 'array',
        items: { type: 'string' },
        description: 'Tag names to toggle: removed if every item has the tag, otherwise added to the items without it.',
      },
      clearTags: { type: 'boolean', description: 'Remove every tag.' },
      done: {
        anyOf: [{ type: 'boolean' }, { type: 'string', enum: ['toggle'] }],
        description: 'Mark done (true), not done (false), or "toggle" (done unless every item is already done). Follows the app\'s done date preference.',
      },
    },
    additionalProperties: false,
  },
  result: itemsResultSchema,
  run(params, context) {
    if (params.body != null && params.text != null) {
      throw new AutomationError(ErrorCode.InvalidParams, 'Pass body or text, not both');
    }
    rejectNewlines('body', params.body);
    rejectNewlines('text', params.text);
    rejectNewlines('prependText', params.prependText);
    rejectNewlines('appendText', params.appendText);
    const setTags = Object.entries(params.setTags ?? {}).map(([name, value]) => [tagAttributeName(name), value] as const);
    const removeTags = (params.removeTags ?? []).map(tagAttributeName);
    const toggleTags = (params.toggleTags ?? []).map(tagAttributeName);
    const items = resolveSelection(params, context);

    for (const each of items) {
      if (params.body != null) {
        each.bodyString = params.body;
      }
      if (params.text != null) {
        each.bodyContentString = params.text;
      }
      if (params.prependText != null) {
        each.bodyContentString = params.prependText + each.bodyContentString;
      }
      if (params.appendText != null) {
        each.bodyContentString = each.bodyContentString + params.appendText;
      }
      if (params.type != null) {
        each.setAttribute('data-type', params.type);
      }
      if (params.clearTags) {
        for (const name of each.attributeNames) {
          if (encodesAttributeName(name)) {
            each.removeAttribute(name);
          }
        }
      }
      for (const [name, value] of setTags) {
        each.setAttribute(name, value);
      }
      for (const name of removeTags) {
        each.removeAttribute(name);
      }
    }

    const toggle = (name: string, value: string) => {
      if (items.every((each) => each.hasAttribute(name))) {
        items.forEach((each) => each.removeAttribute(name));
      } else {
        items.filter((each) => !each.hasAttribute(name)).forEach((each) => each.setAttribute(name, value));
      }
    };
    for (const name of toggleTags) {
      toggle(name, '');
    }

    if (params.done === 'toggle') {
      toggle('data-done', doneValue(context));
    } else if (params.done === true) {
      const value = doneValue(context);
      items.filter((each) => !each.hasAttribute('data-done')).forEach((each) => each.setAttribute('data-done', value));
    } else if (params.done === false) {
      items.forEach((each) => each.removeAttribute('data-done'));
    }

    return { items: items.map((each) => snapshot(each)) };
  },
});

type MoveParams = SelectionParams & DestinationParams;

register<MoveParams, OutlineContext>({
  name: 'items.move',
  description: 'Move items, with their children, to a new place.',
  scope: 'outline',
  mutates: true,
  params: {
    type: 'object',
    properties: { ...selectionProperties, ...destinationProperties },
    additionalProperties: false,
  },
  result: itemsResultSchema,
  run(params, context) {
    const roots = branchRoots(resolveSelection(params, context), context.outline);
    const destination = resolveDestination(params, context);
    for (const each of roots) {
      if ((each === destination.parent) || each.contains(destination.parent)) {
        throw new AutomationError(ErrorCode.InvalidOperation, 'Cannot move an item into itself or its descendants');
      }
    }
    let { nextSibling } = destination;
    while (nextSibling && roots.includes(nextSibling)) {
      nextSibling = nextSibling.nextSibling;
    }
    Item.removeItemsFromParents(roots);
    destination.parent.insertChildrenBefore(roots, nextSibling);
    return { items: roots.map((each) => snapshot(each)) };
  },
});

register<MoveParams, OutlineContext>({
  name: 'items.duplicate',
  description: 'Duplicate items with their children. Copies go after the last item unless a destination is given.',
  scope: 'outline',
  mutates: true,
  params: {
    type: 'object',
    properties: { ...selectionProperties, ...destinationProperties },
    additionalProperties: false,
  },
  result: itemsResultSchema,
  run(params, context) {
    const roots = branchRoots(resolveSelection(params, context), context.outline);
    if (!roots.length) {
      return { items: [] };
    }
    const hasDestination = [params.parent, params.position, params.before, params.after].some((each) => each != null);
    const last = roots[roots.length - 1];
    const destination = hasDestination
      ? resolveDestination(params, context)
      : { parent: last.parent!, nextSibling: last.nextSibling };
    const copies = roots.map((each) => context.outline.cloneItem(each, true));
    destination.parent.insertChildrenBefore(copies, destination.nextSibling);
    return { items: copies.map((each) => snapshot(each)) };
  },
});

interface DeleteParams extends SelectionParams {
  keepChildren?: boolean;
}

register<DeleteParams, OutlineContext>({
  name: 'items.delete',
  description: 'Delete items with their children. With keepChildren, delete only the items; their children take their places.',
  scope: 'outline',
  mutates: true,
  params: {
    type: 'object',
    properties: {
      ...selectionProperties,
      keepChildren: { type: 'boolean', description: 'Keep children, moving them up into the deleted items\' places.' },
    },
    additionalProperties: false,
  },
  result: { type: 'object', properties: { count: { type: 'integer', description: 'Items deleted, including children.' } } },
  run(params, context) {
    const { outline } = context;
    const items = resolveSelection(params, context);
    if (params.keepChildren) {
      for (const each of inOutlineOrder(items, outline)) {
        const parent = each.parent!;
        if (each.firstChild) {
          parent.insertChildrenBefore(each.children, each);
        }
        parent.removeChildren(each);
      }
      return { count: items.length };
    }
    const roots = branchRoots(items, outline);
    const count = roots.reduce((total, each) => total + 1 + each.descendants.length, 0);
    Item.removeItemsFromParents(roots);
    return { count };
  },
});

/*
Section: Item Paths
*/

register<{ query?: string }, AutomationContext>({
  name: 'itemPath.check',
  description: 'Check item path syntax. Without a query, returns an item path syntax guide with examples.',
  scope: 'global',
  params: {
    type: 'object',
    properties: { query: { type: 'string', description: 'Item path to check. Counts matches when a document is open.' } },
    additionalProperties: false,
  },
  run({ query }, { outline }) {
    if (query == null || query === '') {
      return { guide: itemPathCookbook, examples: itemPathExamples };
    }
    const types = outline ? itemPathTypes(outline) : { project: true, task: true, note: true };
    const { error } = ItemPath.parse(query, undefined, types);
    if (error) {
      return { valid: false, error: { message: (error as Error).message, ...queryErrorData(error) } };
    }
    return outline ? { valid: true, count: outline.evaluateItemPath(query).length } : { valid: true };
  },
});

/*
Section: Scripts
*/

// Converts a script result to plain JSON. Items become snapshots.
export function scriptResultToJSON(value: unknown): unknown {
  let json: string | undefined;
  try {
    json = JSON.stringify(value, (_key, each) => {
      if (each instanceof Item) {
        return snapshot(each);
      } else if (each instanceof Outline) {
        return { type: 'outline', id: each.id };
      } else if (each instanceof Set) {
        return Array.from(each);
      } else if (each instanceof Map) {
        return Object.fromEntries(each);
      }
      return each;
    });
  } catch (e) {
    throw new AutomationError(ErrorCode.ScriptError, `Script result can't be converted to JSON: ${(e as Error).message}`);
  }
  return json === undefined ? null : JSON.parse(json);
}

const scriptGlobals: Record<string, unknown> = { Outline, Item, ItemPath, DateTime };

// Calls the function in `script` with (target, input). `globals` are in
// scope for the script, in addition to Outline, Item, ItemPath and DateTime.
export function evaluateScript(script: string, target: unknown, input: unknown, globals: Record<string, unknown> = {}): unknown {
  let result: unknown;
  try {
    const scope = { ...scriptGlobals, ...globals };
    const func = new Function(...Object.keys(scope), `return (${script});`)(...Object.values(scope));
    if (typeof func !== 'function') {
      throw new TypeError('script must be a function, such as (outline, input) => input');
    }
    result = func(target, input);
  } catch (e) {
    const error = e as Error;
    throw new AutomationError(ErrorCode.ScriptError, String(error?.message ?? error), { stack: error?.stack });
  }
  if (result != null && typeof (result as { then?: unknown }).then === 'function') {
    throw new AutomationError(ErrorCode.ScriptError, 'Scripts must return their result directly, not a promise');
  }
  return scriptResultToJSON(result);
}

register<{ script: string; input?: unknown }, OutlineContext>({
  name: 'script.evaluate',
  description: 'Run a JavaScript function against the document: (outline, input) => result. Outline, Item, ItemPath and DateTime are in scope. Returned items become item snapshots. Changes are one undo step.',
  scope: 'outline',
  mutates: true,
  params: {
    type: 'object',
    properties: {
      script: { type: 'string', minLength: 1, description: 'Source of a JavaScript function.' },
      input: { description: 'Any JSON value, passed as the function\'s second argument.' },
    },
    required: ['script'],
    additionalProperties: false,
  },
  result: { type: 'object', properties: { result: { description: 'The function\'s return value as JSON.' } } },
  run({ script, input }, { outline }) {
    return { result: evaluateScript(script, outline, input) };
  },
});
