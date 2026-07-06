// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS103: Rewrite code to no longer use __guard__, or convert again using --optional-chaining
 * DS205: Consider reworking code to avoid use of IIFEs
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
let ItemPath;
const ItemPathParser = require('./item-path-parser');
const DateTime = require('./date-time');
const util = require('./util');
const _ = require('underscore-plus');
const {
  shallowArrayEqual
} = util;

module.exports=
(ItemPath = class ItemPath {

  static parse(path, startRule, types) {
    let parsedPath;
    if (startRule == null) { startRule = 'ItemPathExpression'; }
    if (types == null) { types = {}; }
    let exception = null;
    let keywords = [];

    try {
      parsedPath = ItemPathParser.parse(path, {
        startRule,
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

  static evaluate(itemPath, contextItem, options) {
    if (options == null) { options = {}; }
    if (typeof itemPath === 'string') {
      itemPath = new ItemPath(itemPath, options);
    }
    itemPath.options = options;
    const results = itemPath.evaluate(contextItem);
    itemPath.options = options;
    return results;
  }

  constructor(pathExpressionString, options) {
    this.pathExpressionString = pathExpressionString;
    this.options = options;
    if (this.options == null) { this.options = {}; }
    this.itemToRowMap = new Map;
    const parsed = this.constructor.parse(this.pathExpressionString, undefined, this.options.types);
    this.pathExpressionAST = parsed.parsedPath;
    this.pathExpressionKeywords = parsed.keywords;
    this.pathExpressionError = parsed.error;
  }

  /*
  Section: Evaluation
  */

  evaluate(item) {
    let result;
    this.now = new Date;
    this.itemToRowMap.clear();
    if (this.pathExpressionAST) {
      result = this.evaluatePathExpression(this.pathExpressionAST, item);
    } else {
      result = [];
    }
    this.itemToRowMap.clear();
    return result;
  }

  evaluatePathExpression(pathExpressionAST, item) {
    let results;
    const {
      union
    } = pathExpressionAST;
    const {
      intersect
    } = pathExpressionAST;
    const {
      except
    } = pathExpressionAST;
    results;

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

  rowForItem(item) {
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
    return this.itemToRowMap.get(item.id);
  }

  unionOutlineOrderedResults(results1, results2, outline) {
    const results = [];
    let i = 0;
    let j = 0;

    while (true) {
      var each;
      var r1 = results1[i];
      var r2 = results2[j];
      if (!r1) {
        if (r2) {
          for (each of Array.from(results2.slice(j))) {
            results.push(each);
          }
        }
        return results;
      } else if (!r2) {
        if (r1) {
          for (each of Array.from(results1.slice(i))) {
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

  evaluateUnion(pathsAST, item) {
    const results1 = this.evaluatePathExpression(pathsAST[0], item);
    const results2 = this.evaluatePathExpression(pathsAST[1], item);
    return this.unionOutlineOrderedResults(results1, results2, item.outline);
  }

  evaluateIntersect(pathsAST, item) {
    const results1 = this.evaluatePathExpression(pathsAST[0], item);
    const results2 = this.evaluatePathExpression(pathsAST[1], item);
    const results = [];
    let i = 0;
    let j = 0;

    while (true) {
      var r1 = results1[i];
      var r2 = results2[j];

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

  evaluateExcept(pathsAST, item) {
    const results1 = this.evaluatePathExpression(pathsAST[0], item);
    const results2 = this.evaluatePathExpression(pathsAST[1], item);
    const results = [];
    let i = 0;
    let j = 0;

    while (true) {
      var r1Index;
      var r1 = results1[i];
      var r2 = results2[j];

      if (r1 && r2) {
        var r1Row = this.rowForItem(r1);
        while (r2 && (r1Row > this.rowForItem(r2))) {
          j++;
          r2 = results2[j];
        }
      }

      if (!r1) {
        return results;
      } else if (!r2) {
        for (var each of Array.from(results1.slice(i))) {
          results.push(each);
        }
        return results;
      } else if (r1 === r2) {
        r1Index = -1;
        var r2Index = -1;
        i++;
        j++;
      } else {
        results.push(r1);
        r1Index = -1;
        i++;
      }
    }
  }

  evaluatePath(pathAST, item) {
    let results;
    const {
      outline
    } = item;
    let contexts = [];
    results;

    if (pathAST.absolute) {
      item = this.options.root || item.localRoot;
    }

    contexts.push(item);

    for (var step of Array.from(pathAST.steps)) {
      results = [];
      for (var context of Array.from(contexts)) {
        if (results.length) {
          // If evaluating from multiple contexts and we have some results
          // already merge the new set of context results in with the existing.
          var contextResults = [];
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

  evaluateStep(step, item, results) {
    const {
      predicate
    } = step;
    const from = results.length;
    const {
      type
    } = step;

    switch (step.axis) {
      case 'ancestor-or-self':
        var each = item;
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
        var end = item.nextBranch;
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

    return this.sliceResultsFrom(step.slice, results, from);
  }

  evaluatePredicate(type, predicate, item) {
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

  evaluateComparisonPredicate(predicate, item) {
    const leftValue = this.evaluateValue(predicate, 'leftValue', item);
    if ((predicate.rightValue == null)) {
      return (leftValue != null);
    } else {
      const {
        relation
      } = predicate;
      const rightValue = this.evaluateValue(predicate, 'rightValue', item);
      return this.evaluateRelation(leftValue, relation, rightValue, predicate);
    }
  }

  evaluateValue(predicate, name, item) {
    let cacheName;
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

  evaluateFunction(valueFunction, item) {
    const functionName = valueFunction[0];
    switch (functionName) {
      case 'getAttribute':
        return this.evaluteGetAttributeFunction(valueFunction, item);
      case 'count':
        return this.evaluateCountFunction(valueFunction[1], item);
    }
  }

  evaluteGetAttributeFunction(attributePath, item) {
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

  evaluateCountFunction(pathExpressionAST, item) {
    return '' + this.evaluatePathExpression(pathExpressionAST, item).length;
  }

  convertValueForModifier(value, modifier) {
    const Item = require('./item');

    if (modifier.element === 'i') {
      if (modifier.list) {
        return (() => {
          const result = [];
          for (var each of Array.from(Item.attributeValueStringToObject(value, String, true))) {             result.push(each.toLowerCase());
          }
          return result;
        })();
      } else {
        return value.toLowerCase();
      }
    } else if (modifier.element === 'n') {
      return Item.attributeValueStringToObject(value, Number, modifier.list);
    } else if (modifier.element === 'd') {
      if (modifier.list) {
        return (() => {
          const result1 = [];
          for (var each of Array.from(Item.attributeValueStringToObject(value, Date, true))) {             result1.push(__guardMethod__(each, 'getTime', o => o.getTime()));
          }
          return result1;
        })();
      } else {
        return __guardMethod__(Item.attributeValueStringToObject(value, Date), 'getTime', o1 => o1.getTime());
      }
    } else if (modifier.element === 'b') {
      return Item.attributeValueStringToObject(value, Boolean, modifier.list);
    } else if (modifier.element === 's') {
      return Item.attributeValueStringToObject(value, String, modifier.list);
    } else {
      throw new Error('Unexpected Modifier: ' + modifier);
    }
  }

  evaluateRelation(left, relation, right, predicate) {
    let each, eachLeft, eachRight, pass;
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
          for (eachRight of Array.from(right)) {
            pass = false;
            for (eachLeft of Array.from(left)) {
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
          for (eachRight of Array.from(right)) {
            pass = false;
            for (eachLeft of Array.from(left)) {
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
          for (eachRight of Array.from(right)) {
            pass = false;
            for (eachLeft of Array.from(left)) {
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
          for (eachRight of Array.from(right)) {
            pass = false;
            for (eachLeft of Array.from(left)) {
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
            each = right[index];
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
          for (each of Array.from(right)) {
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
      case 'matches':
        var {
          joinedValueRegexCache
        } = predicate;
        if (joinedValueRegexCache === undefined) {
          try {
            joinedValueRegexCache = [];
            if (Array.isArray(right)) {
              for (each of Array.from(right)) {
                joinedValueRegexCache.push(new RegExp(each.toString()));
              }
            } else {
              joinedValueRegexCache.push(new RegExp(right.toString()));
            }
          } catch (error) {
            joinedValueRegexCache = null;
          }
          predicate.joinedValueRegexCache = joinedValueRegexCache;
        }

        if ((joinedValueRegexCache != null ? joinedValueRegexCache.length : undefined) > 0) {
          if (Array.isArray(left)) {
            if ((left.length === 0) || (joinedValueRegexCache.length === 0)) {
              return false;
            }
            for (var eachRightRegex of Array.from(joinedValueRegexCache)) {
              pass = false;
              for (eachLeft of Array.from(left)) {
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
            return left.toString().match(joinedValueRegexCache[0]);
          } else {
            return false;
          }
        } else {
          return false;
        }
    }
  }

  sliceResultsFrom(slice, results, from) {
    if (slice) {
      const length = results.length - from;
      let {
        start
      } = slice;
      let {
        end
      } = slice;

      if (length === 0) {
        return;
      }

      if (end > length) {
        end = length;
      }

      if ((start !== 0) || (end !== length)) {
        let sliced;
        sliced;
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
        Array.prototype.splice.apply(results, [from, results.length - from].concat(sliced));
      }
    }

  }

  /*
  Section: Path to Item
  */

  static lastSegmentToItem(item) {
    let candidateSegment;
    const targetBodyString = item.bodyString.replace(/^\s+|\s+$/g, '');
    let nextCandidateSegmentLength = Math.min(4, targetBodyString.length);

    while (nextCandidateSegmentLength <= targetBodyString.length) {
      candidateSegment = targetBodyString.substr(0, nextCandidateSegmentLength).replace(/^\s+|\s+$/g, '');
      var candidateSegmentLower = candidateSegment.toLowerCase();
      var each = item.parent.firstChild;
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
      candidateSegment = candidateSegment.replace(/\"/g, '\\"'); // escape quotes
      try {
        ItemPathParser.parse(candidateSegment, {startRule: 'StringValue'});
      } catch (e) {
        candidateSegment = `\"${candidateSegment}\"`;
      }
      return candidateSegment;
    } else {
      return `@id = ${item.id}`;
    }
  }

  static pathToItem(item, hoistedItem) {
    if (hoistedItem == null) { hoistedItem = item.localRoot; }
    const segments = [];
    while (item !== hoistedItem) {
      segments.push(this.lastSegmentToItem(item));
      item = item.parent;
    }
    return '/' + segments.reverse().join('/');
  }

  /*
  Section: AST To String
  */

  predicateToString(predicate, group) {
    if (predicate === '*') {
      return '*';
    } else {
      let andAST, notAST, orAST;
      const openGroup = group ? '(' : '';
      const closeGroup = group ? ')' : '';

      if (andAST = predicate.and) {
        return openGroup + this.predicateToString(andAST[0], true) + ' and ' + this.predicateToString(andAST[1], true) + closeGroup;
      } else if (orAST = predicate.or) {
        return openGroup + this.predicateToString(orAST[0], true) + ' or ' + this.predicateToString(orAST[1], true) + closeGroup;
      } else if (notAST = predicate.not) {
        return 'not ' + this.predicateToString(notAST, true);
      } else {
        let modifier, relation, rightValue;
        const result = [];

        let {
          leftValue
        } = predicate;
        if (leftValue && !((leftValue[0] === 'getAttribute') && (leftValue[1] === 'text'))) { // default
          leftValue = this.valueToString(predicate.leftValue);
          if (leftValue) {
            result.push(leftValue);
          }
        }

        if (relation = predicate.relation) {
          if (relation !== 'contains') { //default
            result.push(relation);
          }
        }

        if (modifier = predicate.modifier) {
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

        if (rightValue = this.valueToString(predicate.rightValue)) {
          result.push(rightValue);
        }

        return result.join(' ');
      }
    }
  }

  valueToString(value) {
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
      } catch (error) {
        value = '"' + value + '"';
      }
      return value;
    }
  }

  stepToString(step, first) {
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

  pathToString(pathAST) {
    const stepStrings = [];
    let firstStep = null;
    const first = true;
    for (var step of Array.from(pathAST.steps)) {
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

  pathExpressionToString(itemPath, group) {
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

  toString() {
    return this.pathExpressionToString(this.pathExpressionAST);
  }
});

function __guardMethod__(obj, methodName, transform) {
  if (typeof obj !== 'undefined' && obj !== null && typeof obj[methodName] === 'function') {
    return transform(obj, methodName);
  } else {
    return undefined;
  }
}