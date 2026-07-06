import { repeat } from '../util';
import { Item } from '../item';
import type { AttributedString } from '../attributed-string';
import type { SerializationOptions, SerializationContext } from '../types';

// This is a lossy serialization, both item attributes and attribute runs in
// the body string are lost.

// TODO(types): outline params — Outline, typed in the outline-cluster commit.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DeserializationOutline = any;

/*
Serialization
*/

const beginSerialization = function(items: Item[], options: SerializationOptions, context: SerializationContext): void {
  context.lines = [];
};

const beginSerializeItem = function(_item: Item, _options: SerializationOptions, _context: SerializationContext): void {};

const serializeItemBody = function(item: Item, bodyAttributedString: AttributedString, options: SerializationOptions, context: SerializationContext): void {
  context.lines.push(repeat('\t', item.depth - options.baseDepth!) + bodyAttributedString.string);
};

const endSerializeItem = function(_item: Item | undefined, _options: SerializationOptions, _context: SerializationContext): void {};

const emptyEncodeLastItem = function(_options: SerializationOptions, context: SerializationContext): void {
  context.lines.push('');
};

const endSerialization = (_options: SerializationOptions, context: SerializationContext): string => context.lines.join('\n');

/*
Deserialization
*/

const deserializeItem = function(text: string, outline: DeserializationOutline): Item {
  const item = outline.createItem();
  const indent = text.match(/^\t*/)![0].length + 1;
  const body = text.substring(indent - 1);
  item.indent = indent;
  item.bodyString = body;
  return item;
};

const _parseLinesAndNormalizeIndentation = function(text: string): string[] {
  let lines = text.split('\n');

  // Hack... don't strip off spaces in case of single line. Otherwise when you
  // copy " some text " and paste, then the leading space is always removed...
  if (lines.length > 1) {
    // Find min length leading space sequence.
    // Replace with tags.
    // Remove any left over spaces.
    let spacesPerTab = Number.MAX_VALUE;
    for (const each of lines) {
      const { length } = each;
      let count = 0;
      let i = 0;
      while (i < length) {
        const char = each[i];
        if (char === ' ') {
          count++;
        } else if (char === '\t') {
          if (count > 0) {
            spacesPerTab = Math.min(spacesPerTab, count);
          }
          count = 0;
        } else {
          break;
        }
        i++;
      }
      if (count > 0) {
        spacesPerTab = Math.min(spacesPerTab, count);
      }
    }

    if (spacesPerTab !== Number.MAX_VALUE) {
      text = lines.join('\n');
      const leadingSpacesRegex = new RegExp('^( {' + spacesPerTab + '})+', 'gm');
      text = text.replace(leadingSpacesRegex, matchText => Array(1 + (matchText.length / spacesPerTab)).join('\t'));
      text = text.replace(/^\s+/gm, function(matchText) {
        const index = matchText.indexOf(' ');
        if (index !== -1) {
          return matchText.substr(0, index);
        } else {
          return matchText;
        }
      });
      lines = text.split('\n');
    }
  }

  return lines;
};

const deserializeItems = function(text: string, outline: DeserializationOutline, options?: SerializationOptions, deserializeItemCallback?: (line: string, outline: DeserializationOutline) => Item): Item[] {
  if (options == null) { options = {}; }
  if (deserializeItemCallback == null) { deserializeItemCallback = deserializeItem; }
  const lines = _parseLinesAndNormalizeIndentation(text);
  const flatItems: Item[] = [];
  let emptyLines: Item[] = [];
  for (const eachLine of lines) {
    const eachItem = deserializeItemCallback(eachLine, outline);
    flatItems.push(eachItem);

    if (/^\s*$/.test(eachLine)) {
      emptyLines.push(eachItem);
    } else {
      if (emptyLines.length) {
        const eachItemIndent = eachItem.indent;
        for (const eachEmpty of emptyLines) {
          if (eachEmpty.indent < eachItemIndent) {
            eachEmpty.indent = eachItemIndent;
          }
        }
        emptyLines = [];
      }
    }
  }

  if (emptyLines.length) {
    for (const eachEmpty of emptyLines) {
      eachEmpty.indent = 1;
    }
  }

  const roots = Item.buildItemHiearchy(flatItems);
  return roots;
};

export {
  beginSerialization,
  beginSerializeItem,
  serializeItemBody,
  endSerializeItem,
  endSerialization,
  emptyEncodeLastItem,
  deserializeItems
};
