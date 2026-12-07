import { AutomationError, ErrorCode } from './errors';

// The JSON Schema subset used to describe and validate automation method
// params. describe() hands these to hosts verbatim (MCP tool input schemas,
// CLI help), so keep to keywords every JSON Schema consumer understands.
export interface Schema {
  type?: 'object' | 'array' | 'string' | 'integer' | 'number' | 'boolean' | 'null';
  description?: string;
  properties?: Record<string, Schema>;
  required?: string[];
  additionalProperties?: boolean | Schema;
  items?: Schema;
  enum?: readonly unknown[];
  anyOf?: Schema[];
  minimum?: number;
  minLength?: number;
  default?: unknown;
}

export interface ObjectSchema extends Schema {
  type: 'object';
  properties: Record<string, Schema>;
}

function typeOf(value: unknown): string {
  if (value === null) {
    return 'null';
  } else if (Array.isArray(value)) {
    return 'array';
  } else if (typeof value === 'number') {
    return Number.isInteger(value) ? 'integer' : 'number';
  } else {
    return typeof value;
  }
}

function matchesType(value: unknown, type: NonNullable<Schema['type']>): boolean {
  const actual = typeOf(value);
  return actual === type || (type === 'number' && actual === 'integer');
}

// Returns an error message, or null when value conforms.
function check(value: unknown, schema: Schema, path: string): string | null {
  if (schema.anyOf) {
    const messages: string[] = [];
    for (const each of schema.anyOf) {
      const message = check(value, each, path);
      if (message == null) {
        return null;
      }
      messages.push(message);
    }
    return messages.length === 1 ? messages[0] : `${path} must match one of: ${messages.join('; ')}`;
  }

  if (schema.type && !matchesType(value, schema.type)) {
    return `${path} must be ${schema.type === 'integer' ? 'an integer' : `a ${schema.type}`}`;
  }

  if (schema.enum && !schema.enum.includes(value)) {
    return `${path} must be one of ${schema.enum.map((each) => JSON.stringify(each)).join(', ')}`;
  }

  if (typeof value === 'string' && schema.minLength != null && value.length < schema.minLength) {
    return `${path} must not be empty`;
  }

  if (typeof value === 'number' && schema.minimum != null && value < schema.minimum) {
    return `${path} must be at least ${schema.minimum}`;
  }

  if (Array.isArray(value) && schema.items) {
    for (let i = 0; i < value.length; i++) {
      const message = check(value[i], schema.items, `${path}[${i}]`);
      if (message != null) {
        return message;
      }
    }
  }

  if (typeOf(value) === 'object') {
    const object = value as Record<string, unknown>;
    for (const each of schema.required ?? []) {
      if (object[each] === undefined) {
        return `${path}.${each} is required`;
      }
    }
    for (const [key, eachValue] of Object.entries(object)) {
      if (eachValue === undefined) {
        continue;
      }
      const propertySchema = schema.properties?.[key];
      if (propertySchema) {
        const message = check(eachValue, propertySchema, `${path}.${key}`);
        if (message != null) {
          return message;
        }
      } else if (schema.additionalProperties === false) {
        return `${path}.${key} is not a known parameter`;
      } else if (typeof schema.additionalProperties === 'object') {
        const message = check(eachValue, schema.additionalProperties, `${path}.${key}`);
        if (message != null) {
          return message;
        }
      }
    }
  }

  return null;
}

export function validate(value: unknown, schema: Schema, path = 'params'): void {
  const message = check(value, schema, path);
  if (message != null) {
    throw new AutomationError(ErrorCode.InvalidParams, message);
  }
}
