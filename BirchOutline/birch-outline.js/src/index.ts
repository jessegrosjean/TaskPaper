// @ts-nocheck
// module.exports becomes the `birchoutline` global in the esbuild IIFE
// bundle (a CommonJS entry's exports object is exposed as the global, same
// shape webpack produced). Swift reads these exact property names via
// jsBirchExports.forProperty(...) — keep them stable.
module.exports = {
  Birch: require('./birch'),
  Outline: require('./outline'),
  Item: require('./item'),
  Mutation: require('./mutation'),
  ItemSerializer: require('./item-serializer'),
  ItemPath: require('./item-path'),
  DateTime: require('./date-time'),
  AttributedString: require('./attributed-string'),
  Extensions: require('./extensions'),

  // Private exports
  ItemPathQuery: require('./item-path-query'),
  SpanBuffer: require('./span-buffer'),
  Span: require('./span-buffer/span'),
  shortid: require('./shortid'),
  util: require('./util')
};
