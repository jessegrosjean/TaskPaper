import * as tagsHelper from './tags';
import * as changeDelegate from './change-delegate';
import { repeat } from '../../util';
import * as text from '../text';
import type { Item } from '../../item';
import type { AttributedString } from '../../attributed-string';
import type { SerializationOptions, SerializationContext } from '../../types';

// TODO(types): outline params — Outline, typed in the outline-cluster commit.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DeserializationOutline = any;

const serializeItemBody = function(item: Item, bodyAttributedString: AttributedString, options: SerializationOptions, context: SerializationContext): void {
  let bodyString = bodyAttributedString.string;

  if (item.outline.changeDelegate !== changeDelegate) {
    const itemClone = item.clone();

    // Only need to do this if TaskPaper change delegate isn't alreayd keeping
    // attributes in sync with body text.
    // NOTE (preserved from the original): nothing ever pushes into
    // encodedAttributes, so the block below is a no-op; addTag mutates
    // itemClone's body, which is also never read back.
    let encodedAttributes: string[] | string = [];
    for (const attributeName of item.attributeNames) {
      if (tagsHelper.encodesAttributeName(attributeName)) {
        tagsHelper.addTag(itemClone, attributeName, itemClone.getAttribute(attributeName));
      }
    }

    if (encodedAttributes.length) {
      encodedAttributes = (encodedAttributes as string[]).join(' ');
      if (bodyString.length) {
        encodedAttributes = ' ' + encodedAttributes;
      }
      bodyString += encodedAttributes;
    }
  }

  context.lines.push(repeat('\t', item.depth - options.baseDepth!) + bodyString);
};

const deserializeItem = function(itemString: string, outline: DeserializationOutline): Item {
  const item = outline.createItem();
  const indent = itemString.match(/^\t*/)![0].length + 1;
  let body = itemString.substring(indent - 1);
  item.indent = indent;
  item.bodyString = body;

  if (item.outline.changeDelegate !== changeDelegate) {
    // Unused untested branch. Only need to do this if TaskPaper change
    // delegate isn't already keeping attributes in sync with body text. Idea
    // is to extract attributes from taskpaper body text. Not sure if it's best
    // to
    let removedLength = 0;
    tagsHelper.parseTags(body, function(tag, value, match) {
      item.setAttribute(tag, value);
      const index = match.index - removedLength;
      body = body.substring(0, index) + body.substring(index + match[0].length);
      removedLength += match[0].length;
    });
  }

  return item;
};

const deserializeItems = function(itemsString: string, outline: DeserializationOutline, options?: SerializationOptions): Item[] {
  if (options == null) { options = {}; }
  return text.deserializeItems(itemsString, outline, options, deserializeItem);
};

export { changeDelegate };
export const beginSerialization = text.beginSerialization;
export const beginSerializeItem = text.beginSerializeItem;
export { serializeItemBody, deserializeItems };
export const endSerializeItem = text.endSerializeItem;
export const endSerialization = text.endSerialization;
export const emptyEncodeLastItem = text.emptyEncodeLastItem;
export const itemPathTypes: Record<string, boolean> = { 'project': true, 'task': true, 'note': true };
