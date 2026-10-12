import _ from 'underscore-plus';
import { Item } from './item';
import * as ItemPathParser from './item-path-parser';
import { shallowArrayEqual } from './util';

// The item-path AST is the peggy grammar's untyped object-tree output
// (unions/intersections, steps, predicates, value functions, in-place
// evaluation caches). TODO(types): model it for real when the grammar's
// output shape is written down.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PathExpressionAST = any;

export interface ItemPathOptions {
  root?: Item | null;
  types?: Record<string, unknown>;
  attributeShortcuts?: Record<string, string>;
  [option: string]: unknown;
}

export interface ItemPathParseResult {
  parsedPath: PathExpressionAST;
  keywords: unknown[];
  error: unknown;
}

// Text patterns and tag attribute names (`data-<name>`) for highlighting why
// items matched.
export interface ItemPathHighlightTerms {
  text: RegExp[];
  tags: Set<string>;
}

export class ItemPath {
  pathExpressionString: string;
  options: ItemPathOptions;
  itemToRowMap: Map<string, number>;
  pathExpressionAST: PathExpressionAST;
  pathExpressionKeywords: unknown[];
  pathExpressionError: unknown;
  now: Date | null = null;

  static parse(path: string, startRule?: string, types?: Record<string, unknown>): ItemPathParseResult {
    let parsedPath;
    if (startRule == null) { startRule = 'ItemPathExpression'; }
    if (types == null) { types = {}; }
    let exception = null;
    let keywords: unknown[] = [];

    try {
      parsedPath = ItemPathParser.parse(path, {
        startRule: startRule as 'ItemPathExpression',
        types
      }
      );
    } catch (e) {
      exception = e;
    }

    if (parsedPath) {
      ({
        keywords
      } = parsedPath);
    }

    return {
      parsedPath,
      keywords,
      error: exception
    };
  }

  static evaluate(itemPath: string | ItemPath, contextItem: Item, options?: ItemPathOptions): Item[] {
    if (options == null) { options = {}; }
    if (typeof itemPath === 'string') {
      itemPath = new ItemPath(itemPath, options);
    }
    itemPath.options = options;
    const results = itemPath.evaluate(contextItem);
    itemPath.options = options;
    return results;
  }

  constructor(pathExpressionString: string, options?: ItemPathOptions) {
    this.pathExpressionString = pathExpressionString;
    this.options = options != null ? options : {};
    this.itemToRowMap = new Map();
    const parsed = ItemPath.parse(this.pathExpressionString, undefined, this.options.types);
    this.pathExpressionAST = parsed.parsedPath;
    this.pathExpressionKeywords = parsed.keywords;
    this.pathExpressionError = parsed.error;
  }

  /*
  Section: Highlighting
  */

  // Returns terms from each path's last step predicate, skipping `not`
  // subtrees and the right side of `except`. Null when there are none.
  getHighlightTerms(): ItemPathHighlightTerms | null {
    const terms: ItemPathHighlightTerms = { text: [], tags: new Set() };
    if (this.pathExpressionAST) {
      collectPathExpressionHighlightTerms(this.pathExpressionAST, terms);
    }
    return (terms.text.length > 0 || terms.tags.size > 0) ? terms : null;
  }

  /*
  Section: Evaluation
  */

  evaluate(item: Item): Item[] {
    let result: Item[];
    this.now = new Date();
    this.itemToRowMap.clear();
    if (this.pathExpressionAST) {
      result = this.evaluatePathExpression(this.pathExpressionAST, item);
    } else {
      result = [];
    }
    this.itemToRowMap.clear();
    return result;
  }

  evaluatePathExpression(pathExpressionAST: PathExpressionAST, item: Item): Item[] {
    let results;
    const { union, intersect, except } = pathExpressionAST;

    if (union) {
      results = this.evaluateUnion(union, item);
    } else if (intersect) {
      results = this.evaluateIntersect(intersect, item);
    } else if (except) {
      results = this.evaluateExcept(except, item);
    } else {
      results = this.evaluatePath(pathExpressionAST, item);
    }

    this.sliceResultsFrom(pathExpressionAST.slice, results, 0);

    return results;
  }

  rowForItem(item: Item): number {
    if (this.itemToRowMap.size === 0) {
      const {
        root
      } = item.outline;
      this.itemToRowMap.set(root.id, -1);
      let each = root.firstChild;
      let row = 0;
      while (each) {
        this.itemToRowMap.set(each.id, row);
        each = each.nextItem;
        row++;
      }
    }
    return this.itemToRowMap.get(item.id)!;
  }

  unionOutlineOrderedResults(results1: Item[], results2: Item[], _outline: unknown): Item[] {
    const results: Item[] = [];
    let i = 0;
    let j = 0;

    for (;;) {
      const r1 = results1[i];
      const r2 = results2[j];
      if (!r1) {
        if (r2) {
          for (const each of results2.slice(j)) {
            results.push(each);
          }
        }
        return results;
      } else if (!r2) {
        if (r1) {
          for (const each of results1.slice(i)) {
            results.push(each);
          }
        }
        return results;
      } else if (r1 === r2) {
        results.push(r2);
        i++;
        j++;
      } else {
        if (this.rowForItem(r1) < this.rowForItem(r2)) {
          results.push(r1);
          i++;
        } else {
          results.push(r2);
          j++;
        }
      }
    }
  }

  evaluateUnion(pathsAST: PathExpressionAST, item: Item): Item[] {
    const results1 = this.evaluatePathExpression(pathsAST[0], item);
    const results2 = this.evaluatePathExpression(pathsAST[1], item);
    return this.unionOutlineOrderedResults(results1, results2, item.outline);
  }

  evaluateIntersect(pathsAST: PathExpressionAST, item: Item): Item[] {
    const results1 = this.evaluatePathExpression(pathsAST[0], item);
    const results2 = this.evaluatePathExpression(pathsAST[1], item);
    const results: Item[] = [];
    let i = 0;
    let j = 0;

    for (;;) {
      const r1 = results1[i];
      const r2 = results2[j];

      if (!r1) {
        return results;
      } else if (!r2) {
        return results;
      } else if (r1 === r2) {
        results.push(r2);
        i++;
        j++;
      } else {
        if (this.rowForItem(r1) < this.rowForItem(r2)) {
          i++;
        } else {
          j++;
        }
      }
    }
  }

  evaluateExcept(pathsAST: PathExpressionAST, item: Item): Item[] {
    const results1 = this.evaluatePathExpression(pathsAST[0], item);
    const results2 = this.evaluatePathExpression(pathsAST[1], item);
    const results: Item[] = [];
    let i = 0;
    let j = 0;

    for (;;) {
      const r1 = results1[i];
      let r2 = results2[j];

      if (r1 && r2) {
        const r1Row = this.rowForItem(r1);
        while (r2 && (r1Row > this.rowForItem(r2))) {
          j++;
          r2 = results2[j];
        }
      }

      if (!r1) {
        return results;
      } else if (!r2) {
        for (const each of results1.slice(i)) {
          results.push(each);
        }
        return results;
      } else if (r1 === r2) {
        i++;
        j++;
      } else {
        results.push(r1);
        i++;
      }
    }
  }

  evaluatePath(pathAST: PathExpressionAST, item: Item): Item[] {
    let results: Item[] = [];
    const { outline } = item;

    if (pathAST.absolute) {
      item = this.options.root || item.localRoot;
    }

    let contexts: Item[] = [item];

    for (const step of pathAST.steps) {
      results = [];
      for (const context of contexts) {
        if (results.length) {
          // If evaluating from multiple contexts and we have some results
          // already merge the new set of context results in with the existing.
          const contextResults: Item[] = [];
          this.evaluateStep(step, context, contextResults);
          results = this.unionOutlineOrderedResults(results, contextResults, outline);
        } else {
          this.evaluateStep(step, context, results);
        }
      }
      contexts = results;
    }
    return results;
  }

  evaluateStep(step: PathExpressionAST, item: Item, results: Item[]): void {
    const { predicate, type } = step;
    const from = results.length;
    let each: Item | null;
    let end: Item | null;

    switch (step.axis) {
      case 'ancestor-or-self':
        each = item;
        while (each) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.splice(from, 0, each);
          }
          each = each.parent;
        }
        break;

      case 'ancestor':
        each = item.parent;
        while (each) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.splice(from, 0, each);
          }
          each = each.parent;
        }
        break;

      case 'child':
        each = item.firstChild;
        while (each) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.push(each);
          }
          each = each.nextSibling;
        }
        break;

      case 'descendant-or-self':
        end = item.nextBranch;
        each = item;
        while (each && (each !== end)) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.push(each);
          }
          each = each.nextItem;
        }
        break;

      case 'descendant':
        end = item.nextBranch;
        each = item.firstChild;
        while (each && (each !== end)) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.push(each);
          }
          each = each.nextItem;
        }
        break;

      case 'following-sibling':
        each = item.nextSibling;
        while (each) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.push(each);
          }
          each = each.nextSibling;
        }
        break;

      case 'following':
        each = item.nextItem;
        while (each) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.push(each);
          }
          each = each.nextItem;
        }
        break;

      case 'parent':
        each = item.parent;
        if (each && this.evaluatePredicate(type, predicate, each)) {
          results.push(each);
        }
        break;

      case 'preceding-sibling':
        each = item.previousSibling;
        while (each) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.splice(from, 0, each);
          }
          each = each.previousSibling;
        }
        break;

      case 'preceding':
        each = item.previousItem;
        while (each) {
          if (this.evaluatePredicate(type, predicate, each)) {
            results.splice(from, 0, each);
          }
          each = each.previousItem;
        }
        break;

      case 'self':
        if (this.evaluatePredicate(type, predicate, item)) {
          results.push(item);
        }
        break;
    }

    this.sliceResultsFrom(step.slice, results, from);
  }

  evaluatePredicate(type: string, predicate: PathExpressionAST, item: Item): boolean {
    let andP, notP, orP;
    if ((type !== '*') && (type !== item.getAttribute('data-type'))) {
      return false;
    } else if (predicate === '*') {
      return true;
    } else if ((andP = predicate.and)) {
      return this.evaluatePredicate('*', andP[0], item) && this.evaluatePredicate('*', andP[1], item);
    } else if ((orP = predicate.or)) {
      return this.evaluatePredicate('*', orP[0], item) || this.evaluatePredicate('*', orP[1], item);
    } else if ((notP = predicate.not)) {
      return !this.evaluatePredicate('*', notP, item);
    } else {
      return this.evaluateComparisonPredicate(predicate, item);
    }
  }

  evaluateComparisonPredicate(predicate: PathExpressionAST, item: Item): boolean {
    const leftValue = this.evaluateValue(predicate, 'leftValue', item);
    if ((predicate.rightValue == null)) {
      return (leftValue != null);
    } else {
      const {
        relation
      } = predicate;
      const rightValue = this.evaluateValue(predicate, 'rightValue', item);
      return !!this.evaluateRelation(leftValue, relation, rightValue, predicate);
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  evaluateValue(predicate: PathExpressionAST, name: 'leftValue' | 'rightValue', item: Item): any {
    let cacheName: string | null;
    const value = predicate[name];

    if (value == null) {
      return;
    }

    if (name === 'leftValue') {
      cacheName = 'leftValueCache';
    } else {
      cacheName = 'rightValueCache';
    }

    let evaluatedValue = predicate[cacheName];
    if (!evaluatedValue) {
      if (Array.isArray(value)) {
        evaluatedValue = this.evaluateFunction(value, item);
        cacheName = null;
      } else {
        evaluatedValue = value;
      }
      if (evaluatedValue) {
        evaluatedValue = this.convertValueForModifier(evaluatedValue, predicate.modifier);
      }
      if (cacheName) {
        predicate[cacheName] = evaluatedValue;
      }
    }
    return evaluatedValue;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  evaluateFunction(valueFunction: PathExpressionAST, item: Item): any {
    const functionName = valueFunction[0];
    switch (functionName) {
      case 'getAttribute':
        return this.evaluteGetAttributeFunction(valueFunction, item);
      case 'count':
        return this.evaluateCountFunction(valueFunction[1], item);
    }
  }

  evaluteGetAttributeFunction(attributePath: PathExpressionAST, item: Item): string | undefined {
    let value;
    let attributeName = attributePath[1];
    attributeName = (this.options.attributeShortcuts != null ? this.options.attributeShortcuts[attributeName] : undefined) || attributeName;
    switch (attributeName) {
      case 'id':
        return item.id;
      case 'text':
        return item.bodyString;
      default:
        if ((value = item.getAttribute(attributeName))) {
          return value;
        } else {
          return item.getAttribute('data-' + attributeName);
        }
    }
  }

  evaluateCountFunction(pathExpressionAST: PathExpressionAST, item: Item): string {
    return '' + this.evaluatePathExpression(pathExpressionAST, item).length;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  convertValueForModifier(value: string, modifier: PathExpressionAST): any {
    if (modifier.element === 'i') {
      if (modifier.list) {
        return (Item.attributeValueStringToObject(value, String, true) as string[]).map(each => each.toLowerCase());
      } else {
        return value.toLowerCase();
      }
    } else if (modifier.element === 'n') {
      return Item.attributeValueStringToObject(value, Number, modifier.list);
    } else if (modifier.element === 'd') {
      // attributeValueStringToObject returns '' for unparseable dates, so the
      // optional call covers the no-getTime case.
      if (modifier.list) {
        return (Item.attributeValueStringToObject(value, Date, true) as (Date | string)[]).map(each => (each as Date).getTime?.());
      } else {
        return (Item.attributeValueStringToObject(value, Date) as Date | string as Date).getTime?.();
      }
    } else if (modifier.element === 'b') {
      return Item.attributeValueStringToObject(value, Boolean, modifier.list);
    } else if (modifier.element === 's') {
      return Item.attributeValueStringToObject(value, String, modifier.list);
    } else {
      throw new Error('Unexpected Modifier: ' + modifier);
    }
  }

  // Left/right are attribute values already coerced by modifier ([s]/[n]/[d]/[b])
  // conversion — strings, numbers, booleans, or lists of those.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  evaluateRelation(left: any, relation: string, right: any, predicate: PathExpressionAST): boolean {
    let eachLeft, pass;
    switch (relation) {
      case '=':
        if (Array.isArray(left)) {
          return shallowArrayEqual(left, right);
        } else {
          return left === right;
        }
      case '!=':
        if (Array.isArray(left)) {
          return !shallowArrayEqual(left, right);
        } else {
          return left !== right;
        }
      case '<':
        if (Array.isArray(left)) {
          if ((left.length === 0) || (right.length === 0)) {
            return false;
          }
          for (const eachRight of right) {
            pass = false;
            for (eachLeft of left) {
              if (eachLeft < eachRight) {
                pass = true;
                break;
              }
            }
            if (!pass) {
              return false;
            }
          }
          return true;
        } else if (left != null) {
          return left < right;
        } else {
          return false;
        }
      case '>':
        if (Array.isArray(left)) {
          if ((left.length === 0) || (right.length === 0)) {
            return false;
          }
          for (const eachRight of right) {
            pass = false;
            for (eachLeft of left) {
              if (eachLeft > eachRight) {
                pass = true;
                break;
              }
            }
            if (!pass) {
              return false;
            }
          }
          return true;
        } else if (left != null) {
          return left > right;
        } else {
          return false;
        }
      case '<=':
        if (Array.isArray(left)) {
          if ((left.length === 0) || (right.length === 0)) {
            return false;
          }
          for (const eachRight of right) {
            pass = false;
            for (eachLeft of left) {
              if (eachLeft <= eachRight) {
                pass = true;
                break;
              }
            }
            if (!pass) {
              return false;
            }
          }
          return true;
        } else if (left != null) {
          return left <= right;
        } else {
          return false;
        }
      case '>=':
        if (Array.isArray(left)) {
          if ((left.length === 0) || (right.length === 0)) {
            return false;
          }
          for (const eachRight of right) {
            pass = false;
            for (eachLeft of left) {
              if (eachLeft >= eachRight) {
                pass = true;
                break;
              }
            }
            if (!pass) {
              return false;
            }
          }
          return true;
        } else if (left != null) {
          return left >= right;
        } else {
          return false;
        }
      case 'beginswith':
        if (Array.isArray(left)) {
          if ((left.length === 0) || (right.length === 0)) {
            return false;
          }
          for (let index = 0; index < right.length; index++) {
            if (left[index] !== right[index]) {
              return false;
            }
          }
          return true;
        } else if ((left != null ? left.startsWith : undefined)) {
          return left.startsWith(right);
        } else {
          return false;
        }
      case 'contains':
        if (Array.isArray(left)) {
          if ((left.length === 0) || (right.length === 0)) {
            return false;
          }
          for (const each of right) {
            if (left.indexOf(each) === -1) {
              return false;
            }
          }
          return true;
        } else if ((left != null ? left.indexOf : undefined)) {
          return left.indexOf(right) !== -1;
        } else {
          return false;
        }
      case 'endswith':
        if (Array.isArray(left)) {
          if ((left.length === 0) || (right.length === 0)) {
            return false;
          }
          let leftEnd = left.length - 1;
          let rightEnd = right.length - 1;
          while (rightEnd >= 0) {
            if (left[leftEnd] !== right[rightEnd]) {
              return false;
            }
            rightEnd -= 1;
            leftEnd -= 1;
          }
          return true;
        } else if ((left != null ? left.endsWith : undefined)) {
          return left.endsWith(right);
        } else {
          return false;
        }
      case 'matches': {
        let joinedValueRegexCache: RegExp[] | null = predicate.joinedValueRegexCache;
        if (joinedValueRegexCache === undefined) {
          try {
            joinedValueRegexCache = [];
            if (Array.isArray(right)) {
              for (const each of right) {
                joinedValueRegexCache.push(new RegExp(each.toString()));
              }
            } else {
              joinedValueRegexCache.push(new RegExp(right.toString()));
            }
          } catch {
            joinedValueRegexCache = null;
          }
          predicate.joinedValueRegexCache = joinedValueRegexCache;
        }

        if (joinedValueRegexCache != null && joinedValueRegexCache.length > 0) {
          if (Array.isArray(left)) {
            if ((left.length === 0) || (joinedValueRegexCache.length === 0)) {
              return false;
            }
            for (const eachRightRegex of joinedValueRegexCache) {
              pass = false;
              for (eachLeft of left) {
                if (eachLeft.toString().match(eachRightRegex)) {
                  pass = true;
                  break;
                }
              }
              if (!pass) {
                return false;
              }
            }
            return true;
          } else if (left != null) {
            return left.toString().match(joinedValueRegexCache[0]) != null;
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  }

  sliceResultsFrom(slice: { start: number; end: number | null } | null | undefined, results: Item[], from: number): void {
    if (slice) {
      const length = results.length - from;
      let { start, end } = slice;

      if (length === 0) {
        return;
      }

      if (end != null && end > length) {
        end = length;
      }

      if ((start !== 0) || (end !== length)) {
        let sliced: Item | Item[];
        if (start < 0) {
          start += length;
          if (start < 0) {
            start = 0;
          }
        }
        if (start > (length - 1)) {
          start = length - 1;
        }
        if (end === null) {
          sliced = results[from + start];
        } else {
          if (end < 0) { end += length; }
          if (end < start) { end = start; }
          sliced = results.slice(from).slice(start, end);
        }
        results.splice(from, results.length - from, ...(Array.isArray(sliced) ? sliced : [sliced]));
      }
    }

  }

  /*
  Section: Path to Item
  */

  static lastSegmentToItem(item: Item): string {
    let candidateSegment: string | null = null;
    const targetBodyString = item.bodyString.replace(/^\s+|\s+$/g, '');
    let nextCandidateSegmentLength = Math.min(4, targetBodyString.length);

    while (nextCandidateSegmentLength <= targetBodyString.length) {
      candidateSegment = targetBodyString.substr(0, nextCandidateSegmentLength).replace(/^\s+|\s+$/g, '');
      const candidateSegmentLower = candidateSegment.toLowerCase();
      let each = item.parent!.firstChild;
      while (each) {
        if ((each !== item) && (each.bodyString.toLowerCase().indexOf(candidateSegmentLower) !== -1)) {
          nextCandidateSegmentLength++;
          candidateSegment = null;
          break;
        }
        each = each.nextSibling;
      }
      if (candidateSegment) {
        break;
      }
    }

    if (candidateSegment) {
      candidateSegment = candidateSegment.replace(/"/g, '\\"'); // escape quotes
      try {
        ItemPathParser.parse(candidateSegment, {startRule: 'StringValue'});
      } catch {
        candidateSegment = `"${candidateSegment}"`;
      }
      return candidateSegment;
    } else {
      return `@id = ${item.id}`;
    }
  }

  static pathToItem(item: Item, hoistedItem?: Item): string {
    if (hoistedItem == null) { hoistedItem = item.localRoot; }
    const segments: string[] = [];
    while (item !== hoistedItem) {
      segments.push(this.lastSegmentToItem(item));
      item = item.parent!;
    }
    return '/' + segments.reverse().join('/');
  }

  /*
  Section: AST To String
  */

  predicateToString(predicate: PathExpressionAST, group?: boolean): string {
    if (predicate === '*') {
      return '*';
    } else {
      let andAST, notAST, orAST;
      const openGroup = group ? '(' : '';
      const closeGroup = group ? ')' : '';

      if ((andAST = predicate.and)) {
        return openGroup + this.predicateToString(andAST[0], true) + ' and ' + this.predicateToString(andAST[1], true) + closeGroup;
      } else if ((orAST = predicate.or)) {
        return openGroup + this.predicateToString(orAST[0], true) + ' or ' + this.predicateToString(orAST[1], true) + closeGroup;
      } else if ((notAST = predicate.not)) {
        return 'not ' + this.predicateToString(notAST, true);
      } else {
        let modifier, relation, rightValue;
        const result: string[] = [];

        let {
          leftValue
        } = predicate;
        if (leftValue && !((leftValue[0] === 'getAttribute') && (leftValue[1] === 'text'))) { // default
          leftValue = this.valueToString(predicate.leftValue);
          if (leftValue) {
            result.push(leftValue);
          }
        }

        if ((relation = predicate.relation)) {
          if (relation !== 'contains') { //default
            result.push(relation);
          }
        }

        if ((modifier = predicate.modifier)) {
          let modifierText = '';

          if (modifier.element !== 'i') {
            modifierText += modifier.element;
          }

          if (modifier.list !== false) {
            modifierText += 'l';
          }

          if (modifierText.length > 0) {
            result.push('[' + modifierText + ']');
          }
        }

        if ((rightValue = this.valueToString(predicate.rightValue))) {
          result.push(rightValue);
        }

        return result.join(' ');
      }
    }
  }

  valueToString(value: PathExpressionAST): string | undefined {
    if (!value) { return; }

    if (Array.isArray(value)) {
      const functionName = value[0];
      if (functionName === 'getAttribute') {
        return '@' + value.slice(1).join(':');
      } else if (functionName === 'count') {
        return 'count(' + this.pathExpressionToString(value[1]) + ')';
      }
    } else {
      try {
        ItemPathParser.parse(value,
          {startRule: 'StringValue'});
      } catch {
        value = '"' + value + '"';
      }
      return value;
    }
  }

  stepToString(step: PathExpressionAST, first?: boolean): string {
    const predicate = this.predicateToString(step.predicate);
    switch (step.axis) {
      case 'child':
        return predicate;
      case 'descendant':
        if (first) {
          return predicate; // default
        } else {
          return '/' + predicate;
        }
      case 'descendant-or-self':
        return '//' + predicate;
      case 'parent':
        return '..' + predicate;
      default:
        return step.axis + '::' + predicate;
    }
  }

  pathToString(pathAST: PathExpressionAST): string {
    const stepStrings: string[] = [];
    let firstStep = null;
    for (const step of pathAST.steps) {
      if (!firstStep) {
        firstStep = step;
        stepStrings.push(this.stepToString(step, true));
      } else {
        stepStrings.push(this.stepToString(step));
      }
    }
    if (pathAST.absolute && !(firstStep.axis === 'descendant')) {
      return '/' + stepStrings.join('/');
    } else {
      return stepStrings.join('/');
    }
  }

  pathExpressionToString(itemPath: PathExpressionAST, group?: boolean): string {
    let except, intersect, union;
    const openGroup = group ? '(' : '';
    const closeGroup = group ? ')' : '';
    if ((union = itemPath.union)) {
      return openGroup + this.pathExpressionToString(union[0], true) + ' union ' + this.pathExpressionToString(union[1], true) + closeGroup;
    } else if ((intersect = itemPath.intersect)) {
      return openGroup + this.pathExpressionToString(intersect[0], true) + ' intersect ' + this.pathExpressionToString(intersect[1], true) + closeGroup;
    } else if ((except = itemPath.except)) {
      return openGroup + this.pathExpressionToString(except[0], true) + ' except ' + this.pathExpressionToString(except[1], true) + closeGroup;
    } else {
      return this.pathToString(itemPath);
    }
  }

  toString(): string {
    return this.pathExpressionToString(this.pathExpressionAST);
  }
}

function collectPathExpressionHighlightTerms(pathExpressionAST: PathExpressionAST, terms: ItemPathHighlightTerms): void {
  const { union, intersect, except } = pathExpressionAST;
  if (union || intersect) {
    for (const each of (union || intersect)) {
      collectPathExpressionHighlightTerms(each, terms);
    }
  } else if (except) {
    collectPathExpressionHighlightTerms(except[0], terms);
  } else {
    const { steps } = pathExpressionAST;
    collectPredicateHighlightTerms(steps[steps.length - 1].predicate, terms);
  }
}

function collectPredicateHighlightTerms(predicate: PathExpressionAST, terms: ItemPathHighlightTerms): void {
  if ((predicate === '*') || predicate.not) {
    return;
  }

  const andOr = predicate.and || predicate.or;
  if (andOr) {
    collectPredicateHighlightTerms(andOr[0], terms);
    collectPredicateHighlightTerms(andOr[1], terms);
    return;
  }

  const { leftValue, relation, modifier, rightValue } = predicate;
  if (!Array.isArray(leftValue) || (leftValue[0] !== 'getAttribute')) {
    return;
  }

  const name: string = leftValue[1];
  if (name === 'text') {
    if ((typeof rightValue !== 'string') || !rightValue || modifier.list || !['i', 's'].includes(modifier.element)) {
      return;
    }
    let pattern: string;
    switch (relation) {
      case 'contains': pattern = _.escapeRegExp(rightValue); break;
      case 'beginswith': pattern = '^' + _.escapeRegExp(rightValue); break;
      case 'endswith': pattern = _.escapeRegExp(rightValue) + '$'; break;
      case 'matches': pattern = rightValue; break;
      default: return;
    }
    try {
      terms.text.push(new RegExp(pattern, modifier.element === 's' ? 'g' : 'gi'));
    } catch {
      // Invalid `matches` pattern; it matches nothing, so highlights nothing.
    }
  } else if ((name !== 'id') && (name !== 'type')) {
    terms.tags.add(name.startsWith('data-') ? name : 'data-' + name);
  }
}

