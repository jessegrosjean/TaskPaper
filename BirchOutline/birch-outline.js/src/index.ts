// @ts-nocheck — comes off in the Phase B sweep: several imports still bind
// decaffeinate `let X` IIFE results whose types are undeterminable until
// those files are unwrapped to plain class declarations.
// The exported object becomes the `birchoutline` global in the esbuild IIFE
// bundle (TS `export =` lowers to `module.exports =`, so the global carries
// exactly these property names — no __esModule marker, no .default nesting).
// Swift reads them via jsBirchExports.forProperty(...) — keep them stable.
import { Birch } from './birch';
import { Outline } from './outline';
import { Item } from './item';
import { Mutation } from './mutation';
import { ItemSerializer } from './item-serializer';
import { ItemPath } from './item-path';
import { DateTime } from './date-time';
import { AttributedString } from './attributed-string';
import { Extensions } from './extensions';

// Private exports
import { ItemPathQuery } from './item-path-query';
import { SpanBuffer } from './span-buffer';
import { Span } from './span-buffer/span';
import shortid from './shortid';
import * as util from './util';

export = {
  Birch,
  Outline,
  Item,
  Mutation,
  ItemSerializer,
  ItemPath,
  DateTime,
  AttributedString,
  Extensions,

  // Private exports
  ItemPathQuery,
  SpanBuffer,
  Span,
  shortid,
  util,
};
