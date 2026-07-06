// Named-function module: AttributedString delegates its toInlineBML*
// members here. This file must not touch AttributedString at module
// evaluation time — it participates in an import cycle with it.
import { AttributedString } from './attributed-string';
import { bmlTags } from './attributed-string-bml-tags';
import ElementType from 'domelementtype';
import _ from 'underscore-plus';
import * as dom from './dom';
import type { DomNode } from './dom';

interface NodeRange {
  start: number;
  end: number;
  node: DomNode;
}

export function toInlineBMLString(attributedString: AttributedString): string {
  const p = dom.createElement('p');
  toInlineBMLInContainer(attributedString, p);
  return dom.getInnerHTML(p, {
    decodeEntities: true,
    lowerCaseTags: true,
    xmlMode: true
  }
  );
}

export function toInlineBMLInContainer(attributedString: AttributedString, container: DomNode): DomNode {
  const nodeRanges = calculateInitialNodeRanges(attributedString);
  const nodeRangeStack = [{
    start: 0,
    end: attributedString.getLength(),
    node: container
  }
  ];
  return buildFragmentFromNodeRanges(nodeRanges, nodeRangeStack);
}

const calculateInitialNodeRanges = function(attributedString: AttributedString): NodeRange[] {
  // For each attribute run create element nodes for each attribute and text node
  // for the text content. Store node along with range over which is should be
  // applied. Return sorted node ranages.
  let nodeRanges: NodeRange[] = [];

  if (attributedString.runBuffer) {
    const tagsToRanges: Record<string, NodeRange | undefined> = {};
    let runLocation = 0;
    let runBuffer = 0;

    for (const run of attributedString.getRuns()) {
      for (const attributeName in run.attributes) {
        const attributeValue = run.attributes[attributeName];
        let nodeRange = tagsToRanges[attributeName];
        if (!nodeRange || (nodeRange.end <= runLocation)) {

          // Create element for each attribute name in run. If is known bmlTag
          // create element directly. Otherwise create span and add the
          // attribute name/value an attribute on the span.
          let element: DomNode;
          if (bmlTags[attributeName]) {
            element = dom.createElement(attributeName);
            if (typeof attributeValue === 'string') {
              element.attribs!['value'] = attributeValue;
            } else if (_.isObject(attributeValue)) {
              const attributeRecord = attributeValue as Record<string, { toString(): string }>;
              for (const attrName in attributeRecord) {
                element.attribs![attrName] = attributeRecord[attrName].toString();
              }
            }
          } else {
            element = dom.createElement('span');
            element.attribs![attributeName] = String(attributeValue);
          }

          nodeRange = {
            node: element,
            start: runLocation,
            end: seekTagRangeEnd(attributeName, attributeValue, runBuffer, runLocation, attributedString)
          };

          tagsToRanges[attributeName] = nodeRange;
          nodeRanges.push(nodeRange);
        }
      }

      const text = run.getString();
      if ((text !== AttributedString.ObjectReplacementCharacter) && (text !== AttributedString.LineSeparatorCharacter)) {
        nodeRanges.push({
          start: runLocation,
          end: runLocation + run.getLength(),
          node: dom.createTextNode(text)
        });
      }

      runLocation += run.getLength();
      runBuffer++;
    }

    nodeRanges.sort(compareNodeRanges);
  } else {
    const string = attributedString.getString();
    nodeRanges = [{
      start: 0,
      end: string.length,
      node: dom.createTextNode(string)
    }];
  }

  return nodeRanges;
};

const seekTagRangeEnd = function(tagName: string, seekTagAttributes: unknown, runBuffer: number, runLocation: number, attributedString: AttributedString): number {
  const attributeRuns = attributedString.getRuns();
  const end = attributeRuns.length;
  for (;;) {
    const run = attributeRuns[runBuffer++];
    const runTagAttributes = run.attributes[tagName];
    const equalAttributes = (runTagAttributes === seekTagAttributes) || _.isEqual(runTagAttributes, seekTagAttributes);
    if (!equalAttributes) {
      return runLocation;
    } else if (runBuffer === end) {
      return runLocation + run.getLength();
    }
    runLocation += run.getLength();
  }
};

const compareNodeRanges = function(a: NodeRange, b: NodeRange): number {
  if (a.start < b.start) {
    return -1;
  } else if (a.start > b.start) {
    return 1;
  } else if (a.end !== b.end) {
    return b.end - a.end;
  } else {
    const aNodeType = a.node.type;
    const bNodeType = b.node.type;
    if (aNodeType !== bNodeType) {
      if (aNodeType === ElementType.Text) {
        return 1;
      } else if (bNodeType === ElementType.Text) {
        return -1;
      } else {
        const aTagName = a.node.name!;
        const bTagName = b.node.name!;
        if (aTagName < bTagName) {
          return -1;
        } else if (aTagName > bTagName) {
          return 1;
        } else {
          return 0;
        }
      }
    } else {
      return 0;
    }
  }
};

const buildFragmentFromNodeRanges = function(nodeRanges: NodeRange[], nodeRangeStack: NodeRange[]): DomNode {
  let i = 0;
  while (i < nodeRanges.length) {
    const range = nodeRanges[i++];
    let parentRange = nodeRangeStack.pop()!;
    while (nodeRangeStack.length && (parentRange.end <= range.start)) {
      parentRange = nodeRangeStack.pop()!;
    }

    if (range.end > parentRange.end) {
      // In this case each has started inside current parent tag, but
      // extends past. Must split this node range into two. Process
      // start part of split here, and insert end part in correct
      // postion (after current parent) to be processed later.
      const splitStart = range;
      const splitEnd = {
        end: splitStart.end,
        start: parentRange.end,
        node: dom.cloneNode(splitStart.node)
      };
      splitStart.end = parentRange.end;
      // Insert splitEnd after current parent in correct location.
      let j = nodeRanges.indexOf(parentRange);
      while (compareNodeRanges(nodeRanges[j], splitEnd) < 0) {
        j++;
      }
      nodeRanges.splice(j, 0, splitEnd);
    }

    dom.appendChild(parentRange.node, range.node);
    nodeRangeStack.push(parentRange);
    nodeRangeStack.push(range);
  }

  return nodeRangeStack[0].node;
};

