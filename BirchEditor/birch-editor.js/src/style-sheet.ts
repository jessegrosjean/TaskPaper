// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS103: Rewrite code to no longer use __guard__, or convert again using --optional-chaining
 * DS104: Avoid inline assignments
 * DS205: Consider reworking code to avoid use of IIFEs
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

let StyleSheet;
const {
  CssSelectorParser
} = require('css-selector-parser');
const parseColorLib = require('parse-color');
const specificity = require('specificity');
const { Item }  = require('birch-outline');
const cssParse = require('css/lib/parse');
const less = require('./less');

const selectorParser = new CssSelectorParser();
selectorParser.registerNestingOperators('>');
selectorParser.registerAttrEqualityMods('^', '$', '*');
selectorParser.enableSubstitutes();

const parseStringList = function(string) {
  const results = [];
  for (var each of Array.from(string.split(','))) {
    results.push(parseString(each));
  }
  return results;
};

var parseString = function(string) {
  const end = string.length - 1;
  if (((string[0] === "'") && (string[end] === "'")) || ((string[0] === '"') && (string[end] === '"'))) {
    string = string.substring(1, end);
    string = string.replace(/\\/g, '');
  }
  return string;
};

const parseColor = function(string) {
  const parsedColor = parseColorLib(string);
  return parsedColor.rgba != null ? parsedColor.rgba : parsedColor.rgb;
};

const parseBool = string => (string === 'true') || (string === '');

const propertyParserLookup = {
  'tint-color': parseColor,
  'backdrop-color': parseColor,

  'color': parseColor,
  'font-family': parseStringList,
  'font-style': null,
  'font-weight': null,
  'font-size': parseFloat,
  'line-height-multiple': parseFloat,
  'paragraph-spacing-before': parseFloat,
  'paragraph-spacing-after': parseFloat,

  // Search bar
  'secondary-text-color': parseColor,
  'error-text-color': parseColor,
  'placeholder-color': parseColor,

  // Editor
  'ui-scale': parseFloat,
  'background-color': parseColor,
  'invisibles-color': parseColor,
  'drop-indicator-color': parseColor,
  'selection-background-color': parseColor,
  'guide-line-color': parseColor,
  'guide-line-width': parseFloat,
  'fold-color': parseColor,
  'caret-color': parseColor,
  'caret-width': parseFloat,
  'item-indent': parseFloat,
  'editor-wrap-to-column': parseFloat,
  'item-wrap-to-column': parseFloat,
  'top-padding-percent': parseFloat,
  'bottom-padding-percent': parseFloat,
  'typewriter-scroll-percent': parseFloat,

  // Item
  'handle-size': parseFloat,
  'handle-color': parseColor,
  'handle-border-color': parseColor,
  'handle-border-width': parseFloat,

  // Run
  'cursor': null,
  'text-decoration': null,
  'text-underline': null,
  'text-underline-color': parseColor,
  'text-strikethrough': null,
  'text-strikethrough-color': parseColor,
  'text-baseline-offset': parseFloat,
  'text-expansion': parseFloat
};

const parsePropertyValue = function(property, value) {
  if (value) {
    const parser = propertyParserLookup[property];
    if (parser) {
      return parser(value);
    } else {
      return value;
    }
  } else {
    return undefined;
  }
};

module.exports =
(StyleSheet = class StyleSheet {

  constructor(lessRules) {
    if (lessRules == null) { lessRules = ''; }
    this.idsToRules = new Map();
    this.sortedSelectors = [];
    this.computedStylesToKeys = new Map();

    let nextID = 0;
    const rulesList = [];

    less.render(lessRules, {}, (error, cssResult) => {
      if (error) {
        console.log(`Error parsing lessRules: ${error}`);
        return (typeof errorCallback === 'function' ? errorCallback(error) : undefined);
      } else {
        let parsedrules;
        try {
          parsedrules = cssParse(cssResult.css).stylesheet.rules;
        } catch (error1) {
          error = error1;
          console.log(`Error parsing cssRules: ${cssResult.css}`);
          parsedrules = [];
        }

        return (() => {
          const result = [];
          for (var eachParsedRule of Array.from(parsedrules)) {
            if (eachParsedRule.type === 'rule') {
              var eachRule = {
                id: `id-${nextID++}`,
                selectors: [],
                declarations: {}
              };

              for (var eachSelector of Array.from(eachParsedRule.selectors)) {
                try {
                  var selector = specificity.calculate(eachSelector)[0];
                  selector.selectorAST = selectorParser.parse(eachSelector);
                  eachRule.selectors.push(selector);
                  selector.rule = eachRule;
                } catch (error2) {
                  error = error2;
                  console.log(`Error parsing selector: ${eachSelector}`);
                }
              }

              for (var eachDeclaration of Array.from(eachParsedRule.declarations)) {
                try {
                  eachRule.declarations[eachDeclaration.property] = parsePropertyValue(eachDeclaration.property, eachDeclaration.value);
                } catch (error3) {
                  error = error3;
                  console.log(`Error parsing property: ${eachDeclaration.property} value: ${eachDeclaration.value}`);
                }
              }

              this.idsToRules.set(eachRule.id, eachRule);
              result.push(rulesList.push(eachRule));
            } else {
              result.push(undefined);
            }
          }
          return result;
        })();
      }
    });

    let declarationOrder = 0;
    for (var eachRule of Array.from(rulesList)) {
      for (var eachSelector of Array.from(eachRule.selectors)) {
        eachSelector.declarationOrder = declarationOrder++;
        this.sortedSelectors.push(eachSelector);
      }
    }
    this.sortedSelectors.sort(function(a, b) {
      const sort = a.specificity.localeCompare(b.specificity);
      if (a.specificity === b.specificity) {
        return a.declarationOrder - b.declarationOrder;
      } else if (a.specificity < b.specificity) {
        return -1;
      } else {
        return 1;
      }
    });
  }

  /*
  Section: Styles
  */

  getStyleForElement(element) {
    return this.getStyleForKey(this.getStyleKeyForElement(element));
  }

  getStyleKeyForElement(element) {
    const matches = [];
    try {
      for (var eachSelector of Array.from(this.sortedSelectors)) {
        if (StyleSheet.matchesSelector(eachSelector.selectorAST, element)) {
          matches.push(eachSelector.rule.id);
        }
      }
    } catch (error) {
      console.log(`Exception matching StyleSheet selector: ${error}`);
    }

    if (matches.length) {
      return matches.join(',');
    } else {
      return null;
    }
  }

  getStyleForKey(key) {
    let style;
    if (!(style = this.computedStylesToKeys.get(key))) {
      style = {};
      if (key) {
        for (var eachRuleID of Array.from(key.split(','))) {
          var declarations;
          if (declarations = __guard__(this.idsToRules.get(eachRuleID), x => x.declarations)) {
            Object.assign(style, declarations);
          }
        }
      }
      this.computedStylesToKeys.set(key, style);
    }
    return style;
  }

  /*
  Section: Computed Styles
  */

  getComputedStyleForElement(element, cache) {
    return this.getComputedStyleForKeyPath(this.getComputedStyleKeyPathForElement(element, cache), cache);
  }

  getComputedStyleKeyPathForElement(element, cache) {
    let left;
    if (!element) {
      return null;
    }

    if (typeof element === 'string') {
      element = {
        tagName: element,
        attributes: {}
      };
    }

    if (element.computedStyleKeyPath) {
      return element.computedStyleKeyPath;
    }
    const key = (left = this.getStyleKeyForElement(element)) != null ? left : '*';
    if (element.parentNode) {
      element.computedStyleKeyPath = `${this.getComputedStyleKeyPathForElement(element.parentNode, cache)}>${key}`;
    } else {
      element.computedStyleKeyPath = key;
    }
    return element.computedStyleKeyPath;
  }

  getComputedStyleForKeyPath(keyPath, cache) {
    let computedStyle = cache != null ? cache[keyPath] : undefined;
    if (!computedStyle) {
      const keyPathItems = keyPath.split('>');
      computedStyle = Object.assign({}, this.getStyleForKey(keyPathItems.pop()));
      if (keyPathItems.length) {
        const ancestorsComputedStyle = this.getComputedStyleForKeyPath(keyPathItems.join('>'));
        if (ancestorsComputedStyle) {
          if (computedStyle['color'] == null) { computedStyle['color'] = ancestorsComputedStyle['color']; }
          if (computedStyle['font-family'] == null) { computedStyle['font-family'] = ancestorsComputedStyle['font-family']; }
          if (computedStyle['font-style'] == null) { computedStyle['font-style'] = ancestorsComputedStyle['font-style']; }
          if (computedStyle['font-weight'] == null) { computedStyle['font-weight'] = ancestorsComputedStyle['font-weight']; }
          if (computedStyle['font-size'] == null) { computedStyle['font-size'] = ancestorsComputedStyle['font-size']; }
          if (computedStyle['line-height-multiple'] == null) { computedStyle['line-height-multiple'] = ancestorsComputedStyle['line-height-multiple']; }
        }
        if (cache != null) {
          cache[keyPath] = computedStyle;
        }
      }
    }
    return computedStyle;
  }

  /*
  Section: Private
  */

  static matchesSelector(selector, element) {
    if (typeof selector === 'string') {
      try {
        selector = selectorParser.parse(selector);
      } catch (error) {
        console.log(`Error parsing selector: ${error}`);
        return false;
      }
    }

    if (typeof element === 'string') {
      element = {
        tagName: element,
        attributes: {}
      };
    }

    const rule1 = selector.rule;
    const rule2 = rule1.rule;

    if (rule2) {
      const rules = [rule1, rule2];

      let each = rule2.rule;
      while (each) {
        rules.push(each);
        each = each.rule;
      }

      for (let i = rules.length - 1; i >= 0; i--) {
        var rule = rules[i];
        var nesting = rule.nestingOperator;
        if ((nesting !== undefined) && (nesting !== '>')) {
          throw Error('Invalid nesting operator: #{nestingOperator}. Only ">" nesting is allowed.');
        }
        if (!element) {
          return false;
        }
        if (!this.matchesRule(rule, element)) {
          return false;
        }
        element = element.parentNode;
      }

      return true;
    } else {
      return this.matchesRule(rule1, element);
    }
  }

  static matchesRule(rule, element) {
    if (rule.tagName && (rule.tagName !== '*') && (rule.tagName !== element.tagName)) {
      return false;
    }

    if (rule.attrs) {
      for (var attr of Array.from(rule.attrs)) {
        var value = (element.attributes != null ? element.attributes[attr.name] : undefined) != null ? (element.attributes != null ? element.attributes[attr.name] : undefined) : element[attr.name];

        if (value == null) {
          return false;
        }

        switch (attr.operator) {
          case undefined:
            break;
          case '=':
            value = Item.objectToAttributeValueString(value);
            if (value !== attr.value) {
              return false;
            }
            break;
          case '^=':
            value = Item.objectToAttributeValueString(value);
            if (value.slice(0, attr.value.length) !== attr.value) {
              return false;
            }
            break;
          case '*=':
            value = Item.objectToAttributeValueString(value);
            if (value.indexOf(attr.value) === -1) {
              return false;
            }
            break;
          case '$=':
            value = Item.objectToAttributeValueString(value);
            if (value.slice(-attr.value.length) !== attr.value) {
              return false;
            }
            break;
          default:
            throw Error('Undefined attribute operator: #{attr.operator}');
        }
      }
    }
    return true;
  }
});

function __guard__(value, transform) {
  return (typeof value !== 'undefined' && value !== null) ? transform(value) : undefined;
}