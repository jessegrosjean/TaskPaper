import { AttributedString } from '../attributed-string';
import { assert } from '../util';
import { Birch } from '../birch';
import { Item } from '../item';
import * as dom from '../dom';
import type { DomNode } from '../dom';
import type { SerializationOptions, SerializationContext } from '../types';

// TODO(types): outline — Outline, typed for real in the outline-cluster
// follow-up (kept any to match Outline's still-loose surface).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DeserializationOutline = any;

/*
Serialization
*/

const beginSerialization = function(items: Item[], options: SerializationOptions, context: SerializationContext): void {
  context.html = dom.createElement('html', {xmlns: 'http://www.w3.org/1999/xhtml'});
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

  const head = dom.createElement('head');
  dom.appendChild(context.html, head);
  const expandedIDs = options != null ? (options.expandedIDs as string[] | undefined) : undefined;

  if (expandedIDs != null ? expandedIDs.length : undefined) {
    const expandedMeta = dom.createElement('meta', {
      name: 'expandedItems',
      content: expandedIDs!.join(' ')
    }
    );
    dom.appendChild(head, expandedMeta);
  }

  const encodingMeta = dom.createElement('meta', {charset: 'UTF-8'});
  dom.appendChild(head, encodingMeta);

  const body = dom.createElement('body');
  dom.appendChild(context.html, body);

  const rootUL = dom.createElement('ul', {id: Birch.RootID});
  dom.appendChild(body, rootUL);
  context.pushElement(rootUL);
};

const beginSerializeItem = function(item: Item, options: SerializationOptions, context: SerializationContext): void {
  let parentElement = context.topElement();
  if (parentElement.name === 'li') {
    context.popElement();
    const ulElement = dom.createElement('ul');
    dom.appendChild(parentElement, ulElement);
    parentElement = ulElement;
    context.pushElement(ulElement);
  }

  const liElement = dom.createElement('li', {id: item.id});
  for (const eachName of item.attributeNames) {
    const eachValue = item.getAttribute(eachName);
    if ((eachName !== 'indent') || (eachValue !== '1')) {
      liElement.attribs![eachName] = eachValue!;
    }
  }
  dom.appendChild(parentElement, liElement);

  context.pushElement(liElement);
};

const serializeItemBody = function(item: Item, bodyAttributedString: AttributedString, options: SerializationOptions, context: SerializationContext): void {
  const liElement = context.topElement();
  const pElement = dom.createElement('p');
  bodyAttributedString.toInlineBMLInContainer(pElement);
  context.lastSerializedLI = liElement;
  dom.appendChild(liElement, pElement);
};

const endSerializeItem = function(_item: Item | undefined, _options: SerializationOptions, context: SerializationContext): void {
  context.popElement();
};

const endSerialization = function(_options: SerializationOptions, context: SerializationContext): string {
  dom.prettyDOM(context.html, {p: true});
  const result = dom.getOuterHTML(context.html, {
    decodeEntities: true,
    lowerCaseTags: true,
    xmlMode: true
  }
  );
  return '<!DOCTYPE html>\n' + result;
};

/*
Deserialization
*/

const deserializeItems = function(bmlString: string, outline: DeserializationOutline, _options: SerializationOptions): Item[] {
  const parsedDOM = dom.parseDOM(bmlString)!;
  const rootUL =
    dom.getElementById(Birch.RootID, parsedDOM) ??
    dom.getElementById('Birch.Root', parsedDOM) ??
    dom.getElementById('Birch', parsedDOM) ??
    dom.getElementById('Root', parsedDOM);

  if (rootUL) {
    rootUL.attribs!['id'] = Birch.RootID;
    dom.normalizeDOM(rootUL, {'p': true});
    const expandedItemIDs: Record<string, boolean> = {};
    const flatItems: Item[] = [];

    let eachLI: DomNode | null | undefined = dom.firstChild(rootUL);
    while (eachLI) {
      createItem(outline, eachLI, 0, flatItems, function(oldID: string, newID: string) {
        if (expandedItemIDs[oldID]) {
          delete expandedItemIDs[oldID];
        }
        expandedItemIDs[newID] = true;
      });
      eachLI = eachLI.next;
    }

    const items = Item.buildItemHiearchy(flatItems);
    return items;
  } else {
    throw new Error('Could not find <ul id="Birch"> element.');
  }
};

const createItem = function(outline: DeserializationOutline, liOrRootUL: DomNode, depth: number, flatItems: Item[], remapIDCallback?: (oldID: string, newID: string, item: Item) => void): Item {
  const tagName = liOrRootUL.name;
  if (tagName === 'li') {
    const p = dom.firstChild(liOrRootUL);
    const pOrUL = dom.lastChild(liOrRootUL);
    const pTagName = p != null ? p.name : undefined;
    const pOrULTagName = pOrUL != null ? pOrUL.name : undefined;
    assert(pTagName === 'p', `Expected 'P', but got ${pTagName}`);
    if (pTagName === pOrULTagName) {
      assert(pOrUL === p, "Expect single 'P' child in 'LI'");
    } else {
      assert(pOrULTagName === 'ul', `Expected 'UL', but got ${pOrULTagName}`);
      assert(pOrUL!.prev === p, "Expected previous sibling of 'UL' to be 'P'");
    }
    AttributedString.validateInlineBML(p!);
  } else if (tagName === 'ul') {
    // NOTE: Preserved from the original — DOM nodes have no `id` property
    // (the id lives in attribs), so this asserts `undefined === RootID` and
    // always throws when a bare root <ul> is passed. In practice this
    // function is only ever called with <li> nodes.
    assert((liOrRootUL as { id?: string }).id === Birch.RootID);
  } else {
    assert(false, `Expected 'LI' or 'UL', but got ${tagName}`);
  }

  const P = dom.firstChild(liOrRootUL);
  const UL = dom.lastChild(liOrRootUL);
  const text = AttributedString.fromInlineBML(P!.children!);
  const item = outline.createItem(text, liOrRootUL.attribs!['id'], remapIDCallback);
  flatItems.push(item);

  if (liOrRootUL.attribs) {
    for (const attributeName of Object.keys(liOrRootUL.attribs)) {
      if (attributeName !== 'id') {
        item.setAttribute(attributeName, liOrRootUL.attribs[attributeName]);
      }
    }
  }

  const itemIndent = item.indent || 1;
  depth = depth + itemIndent;
  item.indent = depth;

  if (P !== UL) {
    let eachLI: DomNode | null | undefined = dom.firstChild(UL!);
    while (eachLI) {
      createItem(outline, eachLI, depth, flatItems, remapIDCallback);
      eachLI = eachLI.next;
    }
  }
  return item;
};

export {
  beginSerialization,
  beginSerializeItem,
  serializeItemBody,
  endSerializeItem,
  endSerialization,
  deserializeItems
};
