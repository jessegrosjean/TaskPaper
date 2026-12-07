// Hand-written types for the Peggy-generated date-time parser
// (src/date-time-parser.js, regenerated via `npm run peg`).
// Allowed start rules: DateTimeExpression (default), Time, Duration.

import type moment from 'moment';

export interface DateTimeParseOptions {
  startRule?: 'DateTimeExpression' | 'Time' | 'Duration';
  /** The moment constructor; read by the grammar's initializer. */
  moment: typeof moment;
  /** Anchor for relative expressions ("3 s", "now"); defaults to moment(). */
  currentMoment?: moment.Moment;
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

/** Time and Duration parses return a moment.Duration (the grammar's
 * initializer only needs `moment` for DateTimeExpression anchoring). */
export function parse(input: string, options: { startRule: 'Time' | 'Duration'; moment?: typeof moment; currentMoment?: moment.Moment }): moment.Duration;
/** Returns a moment instance for DateTimeExpression parses. */
export function parse(input: string, options: DateTimeParseOptions): moment.Moment;
