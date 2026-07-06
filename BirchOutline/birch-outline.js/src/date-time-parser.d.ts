// Hand-written types for the Peggy-generated date-time parser
// (src/date-time-parser.js, regenerated via `npm run peg`).
// Allowed start rules: DateTimeExpression (default), Time, Duration.

import type moment from 'moment';

export interface DateTimeParseOptions {
  startRule?: 'DateTimeExpression' | 'Time' | 'Duration';
  /** The moment constructor; read by the grammar's initializer. */
  moment: typeof moment;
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

/** Returns a moment instance for DateTimeExpression parses. */
export function parse(input: string, options: DateTimeParseOptions): moment.Moment;
