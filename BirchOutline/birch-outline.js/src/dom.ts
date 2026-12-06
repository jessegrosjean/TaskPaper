import { ElementType } from 'domelementtype';
import { Parser } from 'htmlparser2';
import { DomHandler, Element, Text, cloneNode as cloneDomNode } from 'domhandler';
import type { AnyNode, ChildNode, ParentNode } from 'domhandler';
import * as domutils from 'domutils';

// Structural view of domhandler's node classes. Callers read fields without
// narrowing; the casts to domhandler's types stay inside this module.
export interface DomNode {
  type: string;
  name?: string;
  data?: string;
  attribs?: Record<string, string>;
  children?: DomNode[];
  parent?: DomNode | null;
  next?: DomNode | null;
  prev?: DomNode | null;
}

const asChild = (node: DomNode): ChildNode => node as unknown as ChildNode;
const asParent = (node: DomNode): ParentNode => node as unknown as ParentNode;
const asAny = (node: DomNode | DomNode[]): AnyNode | AnyNode[] => node as unknown as AnyNode | AnyNode[];

interface ParseOptions {
  decodeEntities?: boolean;
  lowerCaseTags?: boolean;
  xmlMode?: boolean;
}

export interface SerializeOptions {
  decodeEntities?: boolean;
  xmlMode?: boolean;
}

/*
Create
*/

export function parseDOM(string: string, options?: ParseOptions): DomNode[] | null {
  if (!options) {
    options = {
      decodeEntities: true,
      lowerCaseTags: true,
      xmlMode: true,
    };
  }

  let out: DomNode[] | null = null;
  const handler = new DomHandler(function(error, parsedDOM) {
    if (error) {
      throw error;
    } else {
      out = parsedDOM as unknown as DomNode[];
    }
  });

  const parser = new Parser(handler, options);
  parser.write(string);
  parser.end();
  return out;
}

export function createElement(tagName: string, attribs?: Record<string, string> | null): DomNode {
  return new Element(tagName.toLowerCase(), attribs ?? {}) as unknown as DomNode;
}

export const createTextNode = (text: string): DomNode => new Text(text) as unknown as DomNode;

export const cloneNode = (node: DomNode): DomNode => cloneDomNode(asChild(node), true) as unknown as DomNode;

/*
Manipulate
*/

export const appendChild = (parent: DomNode, child: DomNode): void => domutils.appendChild(asParent(parent), asChild(child));

export const insertChildBefore = (parent: DomNode, child: DomNode, _sibling?: DomNode): void => domutils.appendChild(asParent(parent), asChild(child));

export const removeElement = (element: DomNode): void => domutils.removeElement(asChild(element));

export const firstChild = (parent: DomNode): DomNode | undefined => parent.children != null ? parent.children[0] : undefined;

export function lastChild(parent: DomNode): DomNode | null {
  const children = parent.children;
  if (children) {
    return children[children.length - 1];
  }
  return null;
}

export function parents(node: DomNode): DomNode[] {
  const nodes: DomNode[] = [node];
  let each: DomNode | null | undefined = node;
  while ((each = each.parent)) {
    nodes.unshift(each);
  }
  return nodes;
}

export const nextSibling = (node: DomNode): DomNode | null | undefined => node.next;

export const previousSibling = (node: DomNode): DomNode | null | undefined => node.prev;

export function shortestPath(node1: DomNode, node2: DomNode): DomNode[] {
  if (node1 === node2) {
    return [node1];
  } else {
    const parents1 = parents(node1);
    const parents2 = parents(node2);
    let commonDepth = 0;
    while (parents1[commonDepth] === parents2[commonDepth]) {
      commonDepth++;
    }
    parents1.splice(0, commonDepth - 1);
    parents2.splice(0, commonDepth);
    return parents1.concat(parents2);
  }
}

export function commonAncestor(node1: DomNode, node2: DomNode): DomNode | DomNode[] {
  if (node1 === node2) {
    return [node1];
  } else {
    const parents1 = parents(node1);
    const parents2 = parents(node2);
    // Original CoffeeScript referenced an undeclared `depth` here (a
    // ReferenceError if ever invoked — no caller exists); declared with the
    // evident intent, mirroring shortestPath's commonDepth.
    let depth = 0;
    while (parents1[depth] === parents2[depth]) {
      depth++;
    }
    return parents1[depth - 1];
  }
}

export function previousNode(node: DomNode): DomNode | null {
  const prev = previousSibling(node);
  if (prev) {
    return lastDescendantNodeOrSelf(prev);
  } else {
    return node.parent || null;
  }
}

export function nextNode(node: DomNode): DomNode | null {
  const first = firstChild(node);
  if (first) {
    return first;
  } else {
    let next = nextSibling(node);
    if (next) {
      return next;
    } else {
      let parent = node.parent;
      while (parent) {
        next = nextSibling(parent);
        if (next) {
          return next;
        }
        parent = parent.parent;
      }
      return null;
    }
  }
}

export function nodeNextBranch(node: DomNode): DomNode | null {
  let next = nextSibling(node);
  if (next) {
    return next;
  } else {
    let p = node.parent;
    while (p) {
      if ((next = nextSibling(p))) {
        return next;
      }
      p = p.parent;
    }
    return null;
  }
}

export function lastDescendantNodeOrSelf(node: DomNode): DomNode {
  let last = lastChild(node);
  let each = node;
  while (last) {
    each = last;
    last = lastChild(each);
  }
  return each;
}

export const getElementById = (id: string, element: DomNode | DomNode[], _recurse?: boolean): DomNode | null => domutils.getElementById(id, asAny(element)) as unknown as DomNode | null;

export const getElementsByTagName = (name: string, element: DomNode | DomNode[], recurse?: boolean, limit?: number): DomNode[] => domutils.getElementsByTagName(name, asAny(element), recurse, limit) as unknown as DomNode[];

export function normalizeDOM(element: DomNode, skip?: Record<string, boolean | undefined> | null): void {
  if (skip == null) { skip = {}; }
  if (element.name && skip[element.name]) {
    return;
  }
  if ((element.children != null ? element.children.length : 0) > 0) {
    for (const each of element.children!.slice()) {
      if (each.type === ElementType.Text) {
        removeElement(each);
      } else {
        normalizeDOM(each, skip);
      }
    }
  }
}

export function prettyDOM(element: DomNode, skip?: Record<string, boolean | undefined> | null, trimEmpty?: Record<string, boolean | undefined> | null, indent?: string): void {
  if (skip == null) { skip = {}; }
  if (trimEmpty == null) { trimEmpty = {}; }
  if (indent == null) { indent = '\n'; }
  if (element.name && skip[element.name]) {
    return;
  }
  if (element.children!.length > 0) {
    const childIndent = indent + '  ';
    for (const each of element.children!.slice()) {
      domutils.prepend(asChild(each), asChild(createTextNode(childIndent)));
      prettyDOM(each, skip, trimEmpty, childIndent);
    }
    domutils.append(asChild(lastChild(element)!), asChild(createTextNode(indent)));
  }
}

// The XML encoder writes non-ASCII as decimal references; rewrite them as the
// uppercase hex references the original htmlparser2@3 stack produced. Text
// ampersands are already escaped, so every `&#N;` here came from the encoder.
const hexReferences = (html: string): string => html.replace(/&#(\d+);/g, (_m, code: string) => `&#x${Number(code).toString(16).toUpperCase()};`);

export const getInnerHTML = (node: DomNode, options?: SerializeOptions): string => hexReferences(domutils.getInnerHTML(asChild(node), options));

export const getOuterHTML = (node: DomNode, options?: SerializeOptions): string => hexReferences(domutils.getOuterHTML(asChild(node), options));

type CommandListener = (this: unknown, event: { stopPropagation(): void }) => unknown;

export function stopEventPropagation(commandListeners: Record<string, CommandListener>): Record<string, CommandListener> {
  const newCommandListeners: Record<string, CommandListener> = {};
  for (const commandName in commandListeners) {
    const commandListener = commandListeners[commandName];
    newCommandListeners[commandName] = function(event) {
      event.stopPropagation();
      return commandListener.call(this, event);
    };
  }
  return newCommandListeners;
}
