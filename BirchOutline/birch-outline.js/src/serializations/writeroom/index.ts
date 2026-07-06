// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
const { repeat } = require('../../util');
const text = require('../text');

const serializeItemBody = function(item, bodyAttributedString, options, context) {
  const bodyString = bodyAttributedString.string;
  return context.lines.push(repeat('\t', item.depth - options.baseDepth) + bodyString);
};

const deserializeItem = function(itemString, outline) {
  const item = outline.createItem();
  const indent = itemString.match(/^\t*/)[0].length + 1;
  const body = itemString.substring(indent - 1);
  item.indent = indent;
  item.bodyString = body;
  return item;
};

const deserializeItems = function(itemsString, outline, options) {
  if (options == null) { options = {}; }
  return text.deserializeItems(itemsString, outline, options, deserializeItem);
};

module.exports = {
  beginSerialization: text.beginSerialization,
  beginSerializeItem: text.beginSerializeItem,
  serializeItemBody: text.serializeItemBody,
  endSerializeItem: text.endSerializeItem,
  endSerialization: text.endSerialization,
  emptyEncodeLastItem: text.emptyEncodeLastItem,
  deserializeItems: text.deserializeItems,
  itemPathTypes: {}
};