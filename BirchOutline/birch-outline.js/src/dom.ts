import ElementType from 'domelementtype';
// Import only the pieces used (Parser, DomHandler): htmlparser2's package
// index lazily requires its Node-streams API, which would drag Node builtins
// into the JSC bundle.
import Parser from 'htmlparser2/lib/Parser.js';
import DomHandler from 'domhandler';
import domutils from 'domutils';

// The htmlparser2@3-era DOM node shape (HtmlparserDomNode is the ambient
// interface from src/types/htmlparser2.d.ts).
export type DomNode = HtmlparserDomNode;

interface ParseOptions {
  decodeEntities?: boolean;
  lowerCaseTags?: boolean;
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
      out = parsedDOM;
    }
  });

  const parser = new Parser(handler, options);
  parser.write(string);
  parser.done();
  return out;
}

export function createElement(tagName: string, attribs?: Record<string, string> | null): DomNode {
  if (attribs == null) { attribs = {}; }
  return {
    type: ElementType.Tag,
    name: tagName.toLowerCase(),
    attribs,
    children: [],
  };
}

export const createTextNode = (text: string): DomNode => ({
  type: ElementType.Text,
  data: text,
});

export function cloneNode(node: DomNode): DomNode {
  const clone = Object.assign({}, node);
  if (clone.children) {
    clone.children = [];
    for (const each of node.children!) {
      domutils.appendChild(clone, cloneNode(each));
    }
  }
  return clone;
}

/*
Manipulate
*/

export const appendChild = (parent: DomNode, child: DomNode): void => domutils.appendChild(parent, child);

export const insertChildBefore = (parent: DomNode, child: DomNode, _sibling?: DomNode): void => domutils.appendChild(parent, child);

export const removeElement = (element: DomNode): void => domutils.removeElement(element);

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

export const getElementById = (id: string, element: DomNode | DomNode[], _recurse?: boolean): DomNode | null => domutils.getElementById(id, element);

export const getElementsByTagName = (name: string, element: DomNode | DomNode[], recurse?: boolean, limit?: number): DomNode[] => domutils.getElementsByTagName(name, element, recurse, limit);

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
      domutils.prepend(each, createTextNode(childIndent));
      prettyDOM(each, skip, trimEmpty, childIndent);
    }
    domutils.append(lastChild(element)!, createTextNode(indent));
  }
}

export const getInnerHTML = (node: DomNode, options?: object): string => domutils.getInnerHTML(node, options);

export const getOuterHTML = (node: DomNode, options?: object): string => domutils.getOuterHTML(node, options);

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
