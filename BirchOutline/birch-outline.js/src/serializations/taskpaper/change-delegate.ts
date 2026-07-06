import * as smartLinks from './smart-links';
import * as typesHelper from './types';
import * as tagsHelper from './tags';
import type { Item } from '../../item';

interface TagMatch {
  tag: string;
  value: string;
  match: RegExpExecArray;
}

// Hook to insert @one(two) into body text when item.setAttribute('one', 'two')
// is called.
const processItemDidChangeAttribute = function(item: Item, attribute: string, value: string | null | undefined, oldValue: string | null | undefined): void {
  const startBodyString = item.bodyString;

  if (attribute === 'data-type') {
    typesHelper.syncTypeAttributeToItemBody(item, value, oldValue);
  } else if (tagsHelper.encodesAttributeName(attribute)) {
    tagsHelper.syncTagAttributeToItemBody(item, attribute, value);
  }

  if (startBodyString !== item.bodyString) {
    highlightItemBody(item);
  }
};

// Hook to add attribute one=two when the user types @one(two) in body text.
// Also used to update item syntax highlighting.
const processItemDidChangeBody = function(item: Item, oldBody: string): void {
  let contentString;
  const oldTags = tagsHelper.parseTags(oldBody).tags;
  const newTagMatches: TagMatch[] = [];
  const parseResults = tagsHelper.parseTags(item.bodyString, (tag, value, match) => {
    newTagMatches.push({ tag, value, match });
  });
  const newTags = parseResults.tags;

  const {
    bodyString
  } = item;
  if (parseResults.trailingMatch) {
    contentString = bodyString.substr(0, bodyString.length - parseResults.trailingMatch[0].length);
  } else {
    contentString = bodyString;
  }

  const type = typesHelper.parseType(contentString);
  item.setAttribute('data-type', type);

  highlightItemBody(item, type, newTags, newTagMatches, contentString);

  for (const tag in oldTags) {
    if (newTags[tag] == null) {
      item.removeAttribute(tag);
    }
  }

  for (const tag in newTags) {
    if (newTags[tag] !== oldTags[tag]) {
      item.setAttribute(tag, newTags[tag]);
    }
  }
};

const highlightItemBody = function(item: Item, type?: string, tags?: Record<string, string>, tagMatches?: TagMatch[], contentString?: string): void {
  let length;
  const {
    bodyString
  } = item;

  if (!tags) {
    const parsedTagMatches: TagMatch[] = [];
    const parseResults = tagsHelper.parseTags(bodyString, (tag, value, match) => {
      parsedTagMatches.push({ tag, value, match });
    });
    tagMatches = parsedTagMatches;
    ({
      tags
    } = parseResults);

    if (parseResults.trailingMatch) {
      contentString = bodyString.substr(0, bodyString.length - parseResults.trailingMatch[0].length);
    } else {
      contentString = bodyString;
    }
  }

  for (const each of tagMatches!) {
    const { tag, value, match } = each;
    const leadingSpace = match[1];
    const start = match.index + leadingSpace.length;
    length = match[0].length - leadingSpace.length;
    item.addBodyHighlightAttributeInRange('tag', tag, start, length);
    const encodedTagName = tagsHelper.encodeNameForAttributeName(tag);
    let attributes: Record<string, string> = {tagname: tag, link: `filter://@${encodedTagName}`};
    item.addBodyHighlightAttributesInRange(attributes, start, match[2].length + 1);

    if (value != null ? value.length : undefined) {
      if (value.indexOf(',') !== -1) {
        let tagValueItemOffset = 0;
        for (const eachTagValue of value.split(',')) {
          if (eachTagValue.length > 0) {
            const eachTagQuotedValue = `"${eachTagValue.trim()}"`;
            attributes = {tagvalue: eachTagValue, link: `filter://@${encodedTagName} contains[l] ${eachTagQuotedValue}`};
            item.addBodyHighlightAttributesInRange(attributes, start + 1 + match[2].length + 1 + tagValueItemOffset, eachTagValue.length);
          }
          tagValueItemOffset += eachTagValue.length + 1;
        }
      } else {
        attributes = {tagvalue: value, link: `filter://@${encodedTagName} = "${value}"`};
        item.addBodyHighlightAttributesInRange(attributes, start + 1 + match[2].length + 1, value.length);
      }
    }
  }

  if (type == null) { type = typesHelper.parseType(contentString!); }
  if (type === 'task') {
    item.addBodyHighlightAttributesInRange({link: 'button://toggledone', lead: ''}, 0, 1);
    if (contentString!.length > 2) {
      item.addBodyHighlightAttributeInRange('content', "", 2, contentString!.length - 2);
    }
  } else if (type === 'project') {
    if (contentString!.length > 1) {
      item.addBodyHighlightAttributeInRange('content', "", 0, contentString!.length - 1);
    }
  } else {
    if (contentString) {
      item.addBodyHighlightAttributeInRange('content', "", 0, contentString.length);
    }
  }

  smartLinks.highlightLinks(item);
};

export {
  processItemDidChangeBody,
  processItemDidChangeAttribute
};
