import type { Outline } from '../outline';
import type { Item } from '../item';
import { AutomationError, ErrorCode } from './errors';
import { validate } from './schema';
import type { ObjectSchema, Schema } from './schema';

// App preferences that change what methods do. Hosts read them from their
// own settings and pass them in; the JS layer never reads preferences itself.
export interface AutomationPreferences {
  includeDateWhenTaggingDone?: boolean;
  removeExtraTagsWhenArchivingDone?: boolean;
  includeProjectWhenArchivingDone?: boolean;
}

export interface AutomationContext {
  // The target outline, resolved by the host from the `document` param.
  outline?: Outline;
  preferences?: AutomationPreferences;
  // Defaults to the current date; set by tests.
  now?: Date;
  // The outline's editor, when the app hosts the call. Typed by birch-editor.
  editor?: unknown;
  // Resolves symbolic item refs such as `@selection`. Only hosts with an
  // editor provide it.
  resolveSymbol?: (name: string) => Item[] | undefined;
}

// 'outline' methods need a target outline; 'editor' methods also need its
// editor, so only the app can run them; 'global' methods need neither.
export type MethodScope = 'outline' | 'editor' | 'global';

export interface OutlineContext extends AutomationContext {
  outline: Outline;
}

export interface MethodDefinition<P = Record<string, unknown>, C extends AutomationContext = OutlineContext> {
  name: string;
  description: string;
  scope: MethodScope;
  // Mutating methods run inside one undo group and change group.
  mutates?: boolean;
  params: ObjectSchema;
  result?: Schema;
  run(params: P, context: C): unknown;
}

export interface MethodDescription {
  name: string;
  description: string;
  scope: MethodScope;
  mutates: boolean;
  params: ObjectSchema;
  result?: Schema;
}

// Every outline and editor method accepts `document`. The host consumes it to
// pick the outline; it never reaches the method.
const documentParam: Schema = {
  type: 'string',
  description: 'Document file path or id. Defaults to the frontmost document.',
};

const methods = new Map<string, MethodDefinition<never, never>>();

export function register<P, C extends AutomationContext>(definition: MethodDefinition<P, C>): void {
  methods.set(definition.name, definition as unknown as MethodDefinition<never, never>);
}

export function describe(): MethodDescription[] {
  return Array.from(methods.values()).map((each) => {
    const params: ObjectSchema = each.scope !== 'global'
      ? { ...each.params, properties: { document: documentParam, ...each.params.properties } }
      : each.params;
    const description: MethodDescription = {
      name: each.name,
      description: each.description,
      scope: each.scope,
      mutates: each.mutates ?? false,
      params,
    };
    if (each.result) {
      description.result = each.result;
    }
    return description;
  });
}

// Calls a method with already-parsed params. Throws AutomationError.
export function call(name: string, params: unknown, context: AutomationContext): unknown {
  const method = methods.get(name) as MethodDefinition<unknown, AutomationContext> | undefined;
  if (!method) {
    throw new AutomationError(ErrorCode.MethodNotFound, `Unknown method: ${name}`);
  }

  if (params == null) {
    params = {};
  }
  if (typeof params !== 'object' || Array.isArray(params)) {
    throw new AutomationError(ErrorCode.InvalidParams, 'params must be an object');
  }
  if (method.scope !== 'global') {
    const { document: _document, ...rest } = params as Record<string, unknown>;
    params = rest;
  }
  validate(params, method.params);

  const { outline } = context;
  if (method.scope !== 'global' && !outline) {
    throw new AutomationError(ErrorCode.InvalidOperation, `${name} needs a document`);
  }
  if (method.scope === 'editor' && !context.editor) {
    throw new AutomationError(ErrorCode.Unsupported, `${name} needs TaskPaper's editor, so it only runs in the app`);
  }

  if (method.mutates && outline) {
    outline.beginUndoGrouping();
    outline.beginChanges();
    try {
      return method.run(params, context);
    } finally {
      outline.endChanges();
      outline.endUndoGrouping();
    }
  } else {
    return method.run(params, context);
  }
}

// The host entry point: JSON-RPC style result or error, never throws.
// `params` may be a JSON string or an object.
export function dispatch(name: string, params: unknown, context: AutomationContext): string {
  try {
    if (typeof params === 'string') {
      try {
        params = params.length ? JSON.parse(params) : {};
      } catch (e) {
        throw new AutomationError(ErrorCode.ParseError, `Invalid JSON params: ${(e as Error).message}`);
      }
    }
    const result = call(name, params, context ?? {});
    return JSON.stringify({ result: result === undefined ? null : result });
  } catch (e) {
    const error = e instanceof AutomationError
      ? e
      : new AutomationError(ErrorCode.InternalError, String((e as Error)?.message ?? e));
    return JSON.stringify({ error });
  }
}
