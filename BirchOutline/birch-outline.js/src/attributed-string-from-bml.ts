// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS205: Consider reworking code to avoid use of IIFEs
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
// Named-function module: AttributedString installs these as its
// fromInlineBML* statics (see the delegation block at the bottom of
// attributed-string.ts). This file must not touch AttributedString at module
// evaluation time — it participates in a require cycle with it.
const AttributedString = require('./attributed-string');
const bmlTags = require('./attributed-string-bml-tags');
const ItemSerializer = require('./item-serializer');
const ElementType = require('domelementtype');
// Import only the pieces used (Parser, DomHandler): htmlparser2's package
// index lazily requires its Node-streams API, which would drag Node builtins
// into the JSC bundle.
const htmlparser = {
  Parser: require('htmlparser2/lib/Parser.js'),
  DomHandler: require('domhandler'),
};
const { assert } = require('./util');
const dom = require('./dom');

function fromInlineBMLString(inlineBMLString) {
  let result = null;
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

function fromInlineBML(domArray) {
  if (domArray.length === 0) {
    new AttributedString();
  }
  if ((domArray.length === 1) && (domArray[0].type === ElementType.Text)) {
    return new AttributedString(domArray[0].data);
  } else {
    const attributedString = new AttributedString();
    for (var each of Array.from(domArray)) {
      addDOMNodeToAttributedString(each, attributedString);
    }
    return attributedString;
  }
}

function validateInlineBML(inlineBMLContainer) {
  const end = dom.nodeNextBranch(inlineBMLContainer);
  let each = dom.nextNode(inlineBMLContainer);
  return (() => {
    const result = [];
    while (each !== end) {
      var tagName;
      if (tagName = each.name) {
        assert(bmlTags[tagName], `Unexpected tagName '${tagName}' in 'P'`);
      }
      result.push(each = dom.nextNode(each));
    }
    return result;
  })();
}

var addDOMNodeToAttributedString = function(node, attributedString) {
  const {
    type
  } = node;

  if (type === ElementType.Text) {
    return attributedString.appendText(new AttributedString(ItemSerializer.replaceParagraphBreaks(node.data, '')));
  } else if (type === ElementType.Tag) {
    const tagStart = attributedString.getLength();
    let each = dom.firstChild(node);

    if (each) {
      while (each) {
        addDOMNodeToAttributedString(each, attributedString);
        each = each.next;
      }
      if (bmlTags[node.name]) {
        return attributedString.addAttributeInRange(node.name, node.attribs, tagStart, attributedString.getLength() - tagStart);
      }
    } else if (bmlTags[node.name]) {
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

function inlineBMLToText(inlineBMLContainer) {
  if (inlineBMLContainer) {
    const end = dom.nodeNextBranch(inlineBMLContainer);
    let each = dom.nextNode(inlineBMLContainer);
    const text = [];

    while (each !== end) {
      var {
        type
      } = each;

      if (type === ElementType.Text) {
        text.push(each.data);
      } else if ((type === ElementType.Tag) && !dom.firstChild(each)) {
        var tagName = each.name;

        if (tagName === 'br') {
          text.push(AttributedString.LineSeparatorCharacter);
        } else if (tagName === 'img') {
          text.push(AttributedString.ObjectReplacementCharacter);
        }
      }
      each = dom.nextNode(each);
    }
    return text.join('');
  } else {
    return '';
  }
}

module.exports = {
  fromInlineBMLString,
  fromInlineBML,
  validateInlineBML,
  inlineBMLToText
};