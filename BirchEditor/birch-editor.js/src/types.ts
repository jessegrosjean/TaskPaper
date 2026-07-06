// Shared domain vocabulary for birch-editor. Types only — this module must
// never import values, so it can never join a require cycle.

// Domain types shared with the model layer come straight from
// birch-outline's types module.
export type { Range, ItemID } from 'birch-outline/src/types';

// Grown during the tighten stage (Stage 4):
// - ComputedStyle shapes (with style-sheet.ts)
// - sidebar / choice-palette item types
