// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
import { repeat } from '../../util';
import * as text from '../text';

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

// NOTE: the pre-conversion module.exports aliased text.serializeItemBody and
// text.deserializeItems, shadowing the local functions above (which were and
// remain dead code). Preserved exactly; revisit during type-tightening.
export const beginSerialization = text.beginSerialization;
export const beginSerializeItem = text.beginSerializeItem;
const textSerializeItemBody = text.serializeItemBody;
export { textSerializeItemBody as serializeItemBody };
export const endSerializeItem = text.endSerializeItem;
export const endSerialization = text.endSerialization;
export const emptyEncodeLastItem = text.emptyEncodeLastItem;
const textDeserializeItems = text.deserializeItems;
export { textDeserializeItems as deserializeItems };
export const itemPathTypes = {};