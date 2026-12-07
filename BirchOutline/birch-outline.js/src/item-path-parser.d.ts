// Hand-written types for the Peggy-generated item path parser
// (src/item-path-parser.js, regenerated via `npm run peg`).
// Allowed start rules: ItemPathExpression (default), StringValue.

export interface ItemPathParseOptions {
  startRule?: 'ItemPathExpression' | 'StringValue';
  /** Attribute shortcut/type table read by the grammar. */
  types?: Record<string, unknown>;
}

export interface ParserLocation {
  offset: number;
  line: number;
  column: number;
}

export interface ParserLocationRange {
  start: ParserLocation;
  end: ParserLocation;
}

export class SyntaxError extends Error {
  expected: unknown[] | null;
  found: string | null;
  location: ParserLocationRange;
}

/**
 * Returns the parsed path-expression AST (a keyword-annotated object tree;
 * refined by ItemPath at the use sites) or a string for StringValue parses.
 */
export function parse(input: string, options?: ItemPathParseOptions): any;
