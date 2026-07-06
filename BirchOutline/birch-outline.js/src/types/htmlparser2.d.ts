// Minimal hand-written types for the htmlparser2@3-era DOM stack (no
// published types for these majors). Covers only what birch-outline uses:
// the deep Parser import, domhandler's DomHandler + element shape, and the
// domutils helpers called from src/dom.ts.

interface HtmlparserDomNode {
  type: string;
  name?: string;
  data?: string;
  attribs?: Record<string, string>;
  children?: HtmlparserDomNode[];
  parent?: HtmlparserDomNode | null;
  next?: HtmlparserDomNode | null;
  prev?: HtmlparserDomNode | null;
}

declare module 'htmlparser2/lib/Parser.js' {
  interface ParserOptions {
    decodeEntities?: boolean;
    lowerCaseTags?: boolean;
    xmlMode?: boolean;
  }
  class Parser {
    constructor(handler: unknown, options?: ParserOptions);
    write(chunk: string): void;
    done(): void;
  }
  export = Parser;
}

declare module 'domhandler' {
  interface DomHandlerOptions {
    normalizeWhitespace?: boolean;
    withStartIndices?: boolean;
  }
  class DomHandler {
    constructor(
      callback: (error: Error | null, dom: HtmlparserDomNode[]) => void,
      options?: DomHandlerOptions
    );
  }
  export = DomHandler;
}

declare module 'domelementtype' {
  const ElementType: {
    Text: string;
    Tag: string;
    Comment: string;
    CDATA: string;
    Directive: string;
    Script: string;
    Style: string;
    isTag(node: { type: string }): boolean;
  };
  export = ElementType;
}

declare module 'domutils' {
  const domutils: {
    appendChild(parent: HtmlparserDomNode, child: HtmlparserDomNode): void;
    append(node: HtmlparserDomNode, sibling: HtmlparserDomNode): void;
    prepend(node: HtmlparserDomNode, sibling: HtmlparserDomNode): void;
    removeElement(node: HtmlparserDomNode): void;
    getElementById(
      id: string,
      element: HtmlparserDomNode | HtmlparserDomNode[]
    ): HtmlparserDomNode | null;
    getElementsByTagName(
      name: string,
      element: HtmlparserDomNode | HtmlparserDomNode[],
      recurse?: boolean,
      limit?: number
    ): HtmlparserDomNode[];
    getInnerHTML(node: HtmlparserDomNode, options?: object): string;
    getOuterHTML(node: HtmlparserDomNode, options?: object): string;
    [member: string]: any;
  };
  export = domutils;
}
