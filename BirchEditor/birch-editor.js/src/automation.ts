import { Automation } from 'birch-outline/src/automation';
import type { AutomationContext, ItemRef, OutlineContext } from 'birch-outline/src/automation';
import { AutomationError } from 'birch-outline/src/automation/errors';
import { checkQuery, inOutlineOrder, itemRefSchema, resolveOne, resolveRef, snapshot } from 'birch-outline/src/automation/items';
import type { ItemSnapshot } from 'birch-outline/src/automation/items';
import type { Item } from 'birch-outline/src/item';
import Birch from './birch';
import { OutlineEditor } from './outline-editor';
import type { ItemBufferState } from './item-buffer';

// Editor automation methods. Only the app runs these: hosts without an
// editor (the CLI's file mode) get an Unsupported error.

const { ErrorCode, register } = Automation;

export interface EditorContext extends OutlineContext {
  editor: OutlineEditor;
}

export interface EditorState {
  hoisted: ItemSnapshot | null;
  focused: ItemSnapshot | null;
  filter: string;
  selection: {
    items: ItemSnapshot[];
    text: string;
    start: { item: string; offset: number } | null;
    end: { item: string; offset: number } | null;
  };
  displayedCount: number;
}

// The context for calls targeting an editor: its outline, its symbols, and
// the app's preferences.
export function editorContext(editor: OutlineEditor, options: Pick<AutomationContext, 'now'> = {}): EditorContext {
  return {
    outline: editor.outline,
    editor,
    now: options.now,
    preferences: {
      includeDateWhenTaggingDone: Boolean(Birch.preferences.get('BIncludeDateWhenTaggingDone')),
      removeExtraTagsWhenArchivingDone: Boolean(Birch.preferences.get('BRemoveExtraTagsWhenArchivingDone')),
      includeProjectWhenArchivingDone: Boolean(Birch.preferences.get('BIncludeProjectWhenArchivingDone')),
    },
    resolveSymbol(name: string): Item[] | undefined {
      switch (name) {
        case '@selection':
          return editor.selection.displayedSelectedItems;
        case '@focused':
          return editor.focusedItem ? [editor.focusedItem] : [];
        case '@hoisted':
          return editor.hoistedItem.isOutlineRoot ? [] : [editor.hoistedItem];
        default:
          return undefined;
      }
    },
  };
}

export function dispatchForEditor(editor: OutlineEditor, method: string, params: unknown): string {
  return Automation.dispatch(method, params, editorContext(editor));
}

function editorState(editor: OutlineEditor): EditorState {
  const { selection, hoistedItem, focusedItem } = editor;
  const endpoint = (item: Item | null, offset: number | undefined) =>
    item ? { item: item.id, offset: offset ?? 0 } : null;
  return {
    hoisted: hoistedItem.isOutlineRoot ? null : snapshot(hoistedItem),
    focused: focusedItem ? snapshot(focusedItem) : null,
    filter: editor.itemPathFilter ?? '',
    selection: {
      items: selection.displayedSelectedItems.map((each) => snapshot(each)),
      text: selection.location != null ? editor.getTextInRange(selection.location, selection.length) : '',
      start: endpoint(selection.startItem, selection.startOffset),
      end: endpoint(selection.endItem, selection.endOffset),
    },
    displayedCount: editor.numberOfDisplayedItems,
  };
}

const optionalRefSchema = { anyOf: [itemRefSchema, { type: 'null' as const }] };

const editorStateSchema = {
  type: 'object' as const,
  description: 'Hoisted and focused items (null for none), the search filter, the selection, and the number of displayed items.',
};

register<Record<string, never>, EditorContext>({
  name: 'editor.get',
  description: 'Get the document window\'s editor state: hoisted and focused items, search filter, and selection.',
  scope: 'editor',
  params: { type: 'object', properties: {}, additionalProperties: false },
  result: editorStateSchema,
  run(_params, { editor }) {
    return editorState(editor);
  },
});

interface UpdateEditorParams {
  hoist?: ItemRef | null;
  focus?: ItemRef | null;
  filter?: string | null;
  expand?: ItemRef[];
  collapse?: ItemRef[];
  completely?: boolean;
  expansionLevel?: number;
  select?: ItemRef[];
}

register<UpdateEditorParams, EditorContext>({
  name: 'editor.update',
  description: 'Change what the document window shows. Applies hoist, focus, filter, expansion, then selection. Returns the new editor state.',
  scope: 'editor',
  params: {
    type: 'object',
    properties: {
      hoist: { ...optionalRefSchema, description: 'Show only this item\'s children; null shows the whole document.' },
      focus: { ...optionalRefSchema, description: 'Focus on this item, like choosing a project in the sidebar; null for Home. Focusing hoists the item\'s parent, so it overrides hoist.' },
      filter: { anyOf: [{ type: 'string' }, { type: 'null' }], description: 'Item path search filter; "" or null clears it. Unless the app is set to keep focus when searching, a filter without focus or hoist resets them.' },
      expand: { type: 'array', items: itemRefSchema, description: 'Items to expand.' },
      collapse: { type: 'array', items: itemRefSchema, description: 'Items to collapse.' },
      completely: { type: 'boolean', description: 'Expand or collapse descendants too.' },
      expansionLevel: { type: 'integer', minimum: 1, description: 'Expand items above this depth and collapse the rest.' },
      select: { type: 'array', items: itemRefSchema, description: 'Select these items, from the first to the last, revealing them if needed.' },
    },
    additionalProperties: false,
  },
  result: editorStateSchema,
  run(params, context) {
    const { editor, outline } = context;
    const resolveAll = (refs: ItemRef[]) => refs.flatMap((each) => resolveRef(each, context));

    // Resolve and check everything before changing anything.
    const hoist = params.hoist != null ? resolveOne(params.hoist, context, 'hoist') : params.hoist;
    const focus = params.focus != null ? resolveOne(params.focus, context, 'focus') : params.focus;
    if (params.filter) {
      checkQuery(params.filter, outline);
    }
    const expand = resolveAll(params.expand ?? []);
    const collapse = resolveAll(params.collapse ?? []);
    const select = inOutlineOrder(resolveAll(params.select ?? []), outline);

    // One state change, so the item buffer's rules apply as in the app:
    // focus hoists its parent, and a filter alone keeps or resets the focus
    // per the app's preferences.
    const state: ItemBufferState = {};
    if (hoist !== undefined) {
      state.hoistedItem = hoist ?? outline.root;
    }
    if (focus !== undefined) {
      state.focusedItem = focus;
    }
    if (params.filter !== undefined) {
      state.itemPathFilter = params.filter ?? '';
    }
    if (Object.keys(state).length) {
      editor.editorState = state;
    }
    if (params.expansionLevel != null) {
      editor.setExpansionLevel(params.expansionLevel);
    }
    if (expand.length) {
      editor.expand(expand, params.completely, false);
    }
    if (collapse.length) {
      editor.collapse(collapse, params.completely, false);
    }
    if (select.length) {
      const first = select[0];
      const last = select[select.length - 1];
      editor.forceDisplayed(select, true);
      editor.moveSelectionToItems(last, last.bodyString.length, first, 0);
      editor.scrollRangeToVisible();
    }
    return editorState(editor);
  },
});

register<Record<string, never>, EditorContext>({
  name: 'command.list',
  description: 'List the editor commands that command.perform can run.',
  scope: 'editor',
  params: { type: 'object', properties: {}, additionalProperties: false },
  result: {
    type: 'object',
    properties: {
      commands: {
        type: 'array',
        items: { type: 'object', properties: { name: { type: 'string' }, title: { type: 'string' } } },
      },
    },
  },
  run(_params, { editor }) {
    return {
      commands: Birch.commands.findCommands(editor).map((each) => ({ name: each.command, title: each.displayName })),
    };
  },
});

register<{ name: string; details?: unknown }, EditorContext>({
  name: 'command.perform',
  description: 'Run an editor command on the current selection, like choosing it from a menu. Commands that ask for input (such as a date) finish after the user answers: completed is then false.',
  scope: 'editor',
  params: {
    type: 'object',
    properties: {
      name: { type: 'string', minLength: 1, description: 'Command name from command.list, such as "outline-editor:toggle-done".' },
      details: { description: 'Command-specific details.' },
    },
    required: ['name'],
    additionalProperties: false,
  },
  result: {
    type: 'object',
    properties: {
      completed: { type: 'boolean', description: 'False while the command waits for user input.' },
      handled: { anyOf: [{ type: 'boolean' }, { type: 'null' }], description: 'Whether the command ran; null until completed.' },
    },
  },
  run({ name, details }, { editor }) {
    if (!Birch.commands.hasCommand(editor, name)) {
      throw new AutomationError(ErrorCode.InvalidParams, `Unknown command: ${name}; see command.list`);
    }
    let handled: boolean | undefined;
    editor.performCommand(name, details, (result) => {
      handled = Boolean(result);
    });
    return { completed: handled !== undefined, handled: handled ?? null };
  },
});

register<{ script: string; input?: unknown }, EditorContext>({
  name: 'editor.evaluateScript',
  description: 'Run a JavaScript function against the document window\'s editor: (editor, input) => result. editor.outline is the document. Outline, Item, ItemPath, DateTime, Birch and OutlineEditor are in scope. Returned items become item snapshots. Changes are one undo step.',
  scope: 'editor',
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
  run({ script, input }, { editor }) {
    return { result: Automation.evaluateScript(script, editor, input, { Birch, OutlineEditor }) };
  },
});

// The automation API with the editor methods registered, plus helpers for
// calls that target an editor.
export const EditorAutomation = {
  ...Automation,
  editorContext,
  dispatchForEditor,
};
