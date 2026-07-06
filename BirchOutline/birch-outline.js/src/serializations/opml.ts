import { assert } from '../util';
import { Item } from '../item';
import * as dom from '../dom';
import type { DomNode } from '../dom';
import type { AttributedString } from '../attributed-string';
import type { SerializationOptions, SerializationContext } from '../types';

// TODO(types): outline — Outline, typed in the outline-cluster commit.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DeserializationOutline = any;

/*
Serialization
*/

const beginSerialization = function(items: Item[], options: SerializationOptions, context: SerializationContext): void {
  context.opml = dom.createElement('opml', {version: '2.0'});
  context.elementStack = [];

  context.topElement = function(this: SerializationContext): DomNode {
    return this.elementStack[this.elementStack.length - 1];
  };
  context.popElement = function(this: SerializationContext): DomNode | undefined {
    return this.elementStack.pop();
  };
  context.pushElement = function(this: SerializationContext, element: DomNode): void {
    this.elementStack.push(element);
  };

  const headElement = dom.createElement('head');
  const bodyElement = dom.createElement('body');

  dom.appendChild(context.opml, headElement);
  dom.appendChild(context.opml, bodyElement);
  context.pushElement(bodyElement);
};

const beginSerializeItem = function(item: Item, options: SerializationOptions, context: SerializationContext): void {
  const parentElement = context.topElement();
  const outlineElement = dom.createElement('outline', {id: item.id});
  for (const eachName of item.attributeNames) {
    if ((eachName !== 'id') && (eachName !== 'text')) {
      const eachValue = item.getAttribute(eachName);
      if ((eachName !== 'indent') || (eachValue !== '1')) {
        outlineElement.attribs![eachName] = eachValue!;
      }
    }
  }
  dom.appendChild(parentElement, outlineElement);
  context.pushElement(outlineElement);
};

const serializeItemBody = function(item: Item, bodyAttributedString: AttributedString, options: SerializationOptions, context: SerializationContext): void {
  const outlineElement = context.topElement();
  outlineElement.attribs['text'] = bodyAttributedString.toInlineBMLString();
};

const endSerializeItem = function(_item: Item | undefined, _options: SerializationOptions, context: SerializationContext): void {
  context.popElement();
};

const endSerialization = function(_options: SerializationOptions, context: SerializationContext): string {
  dom.prettyDOM(context.opml, {p: true});
  return dom.getOuterHTML(context.opml, {
    decodeEntities: true,
    lowerCaseTags: true,
    xmlMode: true
  }
  );
};

/*
Deserialization
*/

const deserializeItems = function(opmlString: string, outline: DeserializationOutline, _options: SerializationOptions): Item[] {
  const parsedDOM = dom.parseDOM(opmlString);
  const opmlElement = dom.getElementsByTagName('opml', parsedDOM!, false)[0];
  if (!opmlElement) {
    throw new Error('Could not find <opml> element.');
  }
  const bodyElement = dom.getElementsByTagName('body', opmlElement.children!, false)[0];

  if (bodyElement) {
    dom.normalizeDOM(bodyElement);
    const flatItems: Item[] = [];
    let eachOutline: DomNode | null | undefined = dom.firstChild(bodyElement);
    while (eachOutline) {
      createItem(outline, eachOutline, 0, flatItems);
      eachOutline = eachOutline.next;
    }
    const items = Item.buildItemHiearchy(flatItems);
    return items;
  } else {
    throw new Error('Could not find <body> element.');
  }
};

const createItem = function(outline: DeserializationOutline, outlineElement: DomNode, depth: number, flatItems: Item[], remapIDCallback?: unknown): void {
  assert(outlineElement.name === 'outline', `Expected OUTLINE element but got ${outlineElement.name}`);
  const item = outline.createItem('', outlineElement.attribs!['id']);
  item.bodyHTMLString = outlineElement.attribs!['text'] || '';

  for (const each of Object.keys(outlineElement.attribs!)) {
    if (each !== 'id') {
      item.setAttribute(each, outlineElement.attribs![each]);
    }
  }

  const itemIndent = item.indent || 1;
  depth = depth + itemIndent;
  item.indent = depth;

  flatItems.push(item);

  let eachOutline: DomNode | null | undefined = dom.firstChild(outlineElement);
  while (eachOutline) {
    createItem(outline, eachOutline, depth, flatItems, remapIDCallback);
    eachOutline = eachOutline.next;
  }
};

export {
  beginSerialization,
  beginSerializeItem,
  serializeItemBody,
  endSerializeItem,
  endSerialization,
  deserializeItems
};
