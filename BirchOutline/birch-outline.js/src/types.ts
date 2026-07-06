// Shared domain vocabulary for birch-outline (and, via import type, for
// birch-editor). Types only — this module must never import values, so it
// can never join a require cycle.

/** A character range: location + length (NSRange-shaped, used across the
 * span buffers, attributed strings, and the Swift bridge). */
export interface Range {
  location: number;
  length: number;
}

/** Outline item identifier (shortid-generated). */
export type ItemID = string;

// Grown during the tighten stage:
// - AttributedStringRun (finalized with run-buffer typing)
// - SerializationOptions / ItemSerialization protocol (with item-serializer)
