// Shared domain vocabulary for birch-editor. Types only — this module must
// never import values, so it can never join a require cycle.

// Domain types shared with the model layer come straight from
// birch-outline's types module.
export type { Range, ItemID } from 'birch-outline/src/types';

/** A computed style: parsed declaration values keyed by CSS property name
 * (colors are rgba arrays, numeric properties numbers, font-family a string
 * list — see style-sheet.ts's propertyParserLookup). */
export type ComputedStyle = Record<string, unknown>;

/** The element shape StyleSheet matches selectors against: a tag name plus
 * attributes, an optional parent chain, and a computedStyleKeyPath memo the
 * stylesheet writes back. Deliberately loose enough that Item satisfies it
 * structurally — specs and the editor match items directly. */
export interface StyledElement {
  tagName: string;
  attributes?: Record<string, unknown> | null;
  parentNode?: StyledElement | null;
  computedStyleKeyPath?: string | null;
}

// Grown during the tighten stage (Stage 4):
// - sidebar / choice-palette item types (if needed once those convert)
