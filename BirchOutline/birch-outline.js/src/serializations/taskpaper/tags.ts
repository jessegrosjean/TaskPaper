import { Item } from '../../item';
import type { Range } from '../../types';

// These patterns are long-lived and delicate — kept byte-identical through
// the TypeScript conversion (including redundant escapes and combining
// characters in character classes).
/* eslint-disable no-useless-escape, no-misleading-character-class */
// Tag word
const tagWordStartCharsRegex = /[A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
const tagWordCharsRegex =  /[\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]/;
const tagWordRegexString = `(?:${tagWordStartCharsRegex.source}|${tagWordCharsRegex.source})*`;

// Tag value
const tagValueRegex = /\(((?:\\\(|\\\)|[^()])*)\)/;
const tagValueRegexString = tagValueRegex.source;

// Tag
const tagRegexString = `(^|\\s+)@(${tagWordRegexString})(?:${tagValueRegexString})?(?=\\s|$)`;
const tagRegex = new RegExp(tagRegexString, 'g');

// Trailing Tags
const trailingTagsRegex = new RegExp(`(${tagRegexString})+\\s*$`, 'g');
/* eslint-enable no-useless-escape, no-misleading-character-class */

const reservedTags: Record<string, boolean> = {
  'data-id': true,
  'data-text': true,
  'data-type': true
};

export interface ParsedTags {
  tags: Record<string, string>;
  trailingMatch: RegExpMatchArray | null | undefined;
}

export type ParseTagsCallback = (tag: string, value: string, match: RegExpExecArray) => void;

const encodesAttributeName = (attributeName: string): boolean => !reservedTags[attributeName] && (attributeName.indexOf('data-') === 0);

const parseTags = function(text: string, callback?: ParseTagsCallback): ParsedTags {
  let trailingMatch;
  const tags: Record<string, string> = {};
  if (text.indexOf('@') !== -1) {
    let match;
    let foundTag = false;
    while ((match = tagRegex.exec(text))) {
      foundTag = true;
      const tag = 'data-' + match[2];
      let value = match[3] != null ? match[3] : '';
      if ((tags[tag] == null) && encodesAttributeName(tag)) {
        value = value.replace(/\\\)/g, ')');
        value = value.replace(/\\\(/g, '(');
        tags[tag] = value;
        if (callback) {
          callback(tag, value, match);
        }
      }
    }
    if (foundTag) {
      trailingMatch = text.match(trailingTagsRegex);
    }
  }

  return {
    tags,
    trailingMatch
  };
};

const tagRange = function(text: string, tag: string): Range | undefined {
  let result: Range | undefined = undefined;
  tag = 'data-' + tag;
  parseTags(text, function(eachTag, _eachValue, eachMatch) {
    if (tag === eachTag) {
      result = {
        location: eachMatch.index,
        length: eachMatch[0].length
      };
    }
  });
  return result;
};

const encodeTag = function(tag: string, value?: unknown): string {
  if (value) {
    let valueString = Item.objectToAttributeValueString(value);
    valueString = valueString.replace(/\)/g, '\\)');
    valueString = valueString.replace(/\(/g, '\\(');
    return `@${tag}(${valueString})`;
  } else {
    return `@${tag}`;
  }
};

const addTag = function(item: Item, tag: string, value?: unknown): void {
  let tagString = encodeTag(tag, value);
  let range = tagRange(item.bodyString, tag);
  if (!range) {
    range = {
      location: item.bodyString.length,
      length: 0
    };
  }
  if ((range.location > 0) && !/\s+$/.test(item.bodyString)) {
    tagString = ' ' + tagString;
  }
  item.replaceBodyRange(range.location, range.length, tagString);
};

const removeTag = function(item: Item, tag: string): void {
  const range = tagRange(item.bodyString, tag);
  if (range) {
    item.replaceBodyRange(range.location, range.length, '');
  }
};

const syncTagAttributeToItemBody = function(item: Item, attributeName: string, value: unknown): void {
  const tagName = encodeNameForAttributeName(attributeName);
  if (tagName) {
    if (value != null) {
      addTag(item, tagName, value);
    } else {
      removeTag(item, tagName);
    }
  }
};

const encodeNameForAttributeName = function(attributeName: string): string | null {
  if (encodesAttributeName(attributeName)) {
    return attributeName.substr(5);
  } else {
    return null;
  }
};

export {
  tagWordRegexString,
  syncTagAttributeToItemBody,
  encodeNameForAttributeName,
  encodesAttributeName,
  tagRegex,
  tagRange,
  encodeTag,
  // NOTE: addTag was not exported by the original CoffeeScript even though
  // taskpaper/index.ts calls tagsHelper.addTag — that call sat in a branch
  // that never runs for TaskPaper outlines, so the undefined export never
  // surfaced. Exported now so the reference is at least well-formed.
  addTag,
  parseTags
};
