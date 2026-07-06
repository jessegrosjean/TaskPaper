// Shared domain vocabulary for birch-outline (and, via import type, for
// birch-editor). Types only — this module must never import values, so it
// can never join a require cycle (the imports below are `import type` and
// are fully erased at compile time).

import type { Item } from './item';
import type { AttributedString } from './attributed-string';

/** A character range: location + length (NSRange-shaped, used across the
 * span buffers, attributed strings, and the Swift bridge). */
export interface Range {
  location: number;
  length: number;
}

/** Outline item identifier (shortid-generated). */
export type ItemID = string;

/** Options bag threaded through ItemSerializer.serializeItems /
 * deserializeItems and into each serialization's hooks. */
export interface SerializationOptions {
  type?: string;
  startOffset?: number;
  endOffset?: number;
  baseDepth?: number;
  expandedItems?: Item[];
  [option: string]: unknown;
}

/** Per-call scratch state for one serialize pass; each serialization stores
 * whatever working fields it needs here (lines, element stacks, …). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SerializationContext = Record<string, any>;

/** Protocol implemented by the modules under src/serializations/ and
 * registered with ItemSerializer.registerSerialization. Serialize-side hooks
 * are driven in document order by ItemSerializer.serializeItems; a
 * deserialize-only serialization (e.g. paths) implements just
 * deserializeItems. */
export interface ItemSerialization {
  beginSerialization?(items: Item[], options: SerializationOptions, context: SerializationContext): void;
  beginSerializeItem?(item: Item, options: SerializationOptions, context: SerializationContext): void;
  serializeItemBody?(item: Item, bodyAttributedString: AttributedString, options: SerializationOptions, context: SerializationContext): void;
  endSerializeItem?(item: Item | undefined, options: SerializationOptions, context: SerializationContext): void;
  endSerialization?(options: SerializationOptions, context: SerializationContext): string;
  emptyEncodeLastItem?(options: SerializationOptions, context: SerializationContext): void;
  // TODO(types): outline — Outline, typed in the outline-cluster commit.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  deserializeItems?(serializedItems: string, outline: any, options: SerializationOptions): Item[];
}
