// Named-function module: AttributedString delegates its fromInlineBML*
// statics here. This file must not touch AttributedString at module
// evaluation time — it participates in an import cycle with it.
import { AttributedString } from './attributed-string';
import { bmlTags } from './attributed-string-bml-tags';
import { ItemSerializer } from './item-serializer';
import ElementType from 'domelementtype';
// Import only the pieces used (Parser, DomHandler): htmlparser2's package
// index lazily requires its Node-streams API, which would drag Node builtins
// into the JSC bundle.
import Parser from 'htmlparser2/lib/Parser.js';
import DomHandler from 'domhandler';
const htmlparser = { Parser, DomHandler };
import { assert } from './util';
import * as dom from './dom';
import type { DomNode } from './dom';

export function fromInlineBMLString(inlineBMLString: string): AttributedString | null {
  let result: AttributedString | null = null;
  const handler = new htmlparser.DomHandler((error, dom) => {
    if (error) {
      return console.log(error);
    } else {
      return result = fromInlineBML(dom);
    }
  });
  const parser = new htmlparser.Parser(handler, {
    decodeEntities: true,
    lowerCaseTags: true
  }
  );
  parser.write(inlineBMLString);
  parser.done();
  return result;
}

export function fromInlineBML(domArray: DomNode[]): AttributedString {
  if (domArray.length === 0) {
    new AttributedString();
  }
  if ((domArray.length === 1) && (domArray[0].type === ElementType.Text)) {
    return new AttributedString(domArray[0].data);
  } else {
    const attributedString = new AttributedString();
    for (const each of domArray) {
      addDOMNodeToAttributedString(each, attributedString);
    }
    return attributedString;
  }
}

export function validateInlineBML(inlineBMLContainer: DomNode): void {
  const end = dom.nodeNextBranch(inlineBMLContainer);
  let each = dom.nextNode(inlineBMLContainer);
  while (each !== end) {
    const tagName = each!.name;
    if (tagName) {
      assert(bmlTags[tagName], `Unexpected tagName '${tagName}' in 'P'`);
    }
    each = dom.nextNode(each!);
  }
}

const addDOMNodeToAttributedString = function(node: DomNode, attributedString: AttributedString): void {
  const {
    type
  } = node;

  if (type === ElementType.Text) {
    return attributedString.appendText(new AttributedString(ItemSerializer.replaceParagraphBreaks(node.data!, '')));
  } else if (type === ElementType.Tag) {
    const tagStart = attributedString.getLength();
    let each: DomNode | null | undefined = dom.firstChild(node);

    if (each) {
      while (each) {
        addDOMNodeToAttributedString(each, attributedString);
        each = each.next;
      }
      if (bmlTags[node.name!]) {
        return attributedString.addAttributeInRange(node.name!, node.attribs, tagStart, attributedString.getLength() - tagStart);
      }
    } else if (bmlTags[node.name!]) {
      if (node.name === 'br') {
        const lineBreak = new AttributedString(AttributedString.LineSeparatorCharacter);
        lineBreak.addAttributeInRange('br', node.attribs, 0, 1);
        return attributedString.appendText(lineBreak);
      } else if (node.name === 'img') {
        const image = new AttributedString(AttributedString.ObjectReplacementCharacter);
        image.addAttributeInRange('img', node.attribs, 0, 1);
        return attributedString.appendText(image);
      }
    }
  }
};

export function inlineBMLToText(inlineBMLContainer: DomNode | null | undefined): string {
  if (inlineBMLContainer) {
    const end = dom.nodeNextBranch(inlineBMLContainer);
    let each = dom.nextNode(inlineBMLContainer);
    const text: (string | undefined)[] = [];

    while (each !== end) {
      const { type } = each!;

      if (type === ElementType.Text) {
        text.push(each!.data);
      } else if ((type === ElementType.Tag) && !dom.firstChild(each!)) {
        const tagName = each!.name;

        if (tagName === 'br') {
          text.push(AttributedString.LineSeparatorCharacter);
        } else if (tagName === 'img') {
          text.push(AttributedString.ObjectReplacementCharacter);
        }
      }
      each = dom.nextNode(each!);
    }
    return text.join('');
  } else {
    return '';
  }
}

