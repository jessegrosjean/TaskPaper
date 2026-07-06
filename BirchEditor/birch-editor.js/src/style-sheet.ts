// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

import { CssSelectorParser } from 'css-selector-parser';
import type { RuleSet, Rule, Selector } from 'css-selector-parser';
import type { SpecificityResult } from 'specificity';
import parseColorLib from 'parse-color';
import * as specificity from 'specificity';
import { Item } from 'birch-outline/src/item';
import cssParse from 'css/lib/parse';
import less = require('./less');
import type { ComputedStyle, StyledElement } from './types';

const selectorParser = new CssSelectorParser();
selectorParser.registerNestingOperators('>');
selectorParser.registerAttrEqualityMods('^', '$', '*');
selectorParser.enableSubstitutes();

const parseStringList = function(string: string): string[] {
  const results = [];
  for (const each of string.split(',')) {
    results.push(parseString(each));
  }
  return results;
};

const parseString = function(string: string): string {
  const end = string.length - 1;
  if (((string[0] === "'") && (string[end] === "'")) || ((string[0] === '"') && (string[end] === '"'))) {
    string = string.substring(1, end);
    string = string.replace(/\\/g, '');
  }
  return string;
};

const parseColor = function(string: string): number[] | undefined {
  const parsedColor = parseColorLib(string);
  return parsedColor.rgba != null ? parsedColor.rgba : parsedColor.rgb;
};

const propertyParserLookup: Record<string, ((value: string) => unknown) | null> = {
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

const parsePropertyValue = function(property: string, value: string | undefined): unknown {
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

// A stylesheet rule: selectors carry their specificity plus selectorAST/rule/
// declarationOrder expandos (see SpecificityResult's index signature).
interface StyleRule {
  id: string;
  selectors: SpecificityResult[];
  declarations: Record<string, unknown>;
}

class StyleSheet {
  idsToRules: Map<string, StyleRule>;
  sortedSelectors: SpecificityResult[];
  computedStylesToKeys: Map<string | null, ComputedStyle>;

  constructor(lessRules?: string | null) {
    if (lessRules == null) { lessRules = ''; }
    this.idsToRules = new Map();
    this.sortedSelectors = [];
    this.computedStylesToKeys = new Map();

    let nextID = 0;
    const rulesList: StyleRule[] = [];

    // less.render invokes this callback synchronously for import-free input,
    // which is why rulesList is populated by the time the constructor
    // continues below.
    less.render(lessRules, {}, (error, cssResult) => {
      if (error) {
        // NOTE: The original then called an `errorCallback` that was never
        // declared anywhere — inside a typeof guard, so it silently no-op'd.
        // Dropped.
        console.log(`Error parsing lessRules: ${error}`);
      } else {
        let parsedrules: ReturnType<typeof cssParse>['stylesheet']['rules'];
        try {
          parsedrules = cssParse(cssResult!.css).stylesheet.rules;
        } catch {
          console.log(`Error parsing cssRules: ${cssResult!.css}`);
          parsedrules = [];
        }

        for (const eachParsedRule of parsedrules) {
          if (eachParsedRule.type === 'rule') {
            const eachRule: StyleRule = {
              id: `id-${nextID++}`,
              selectors: [],
              declarations: {}
            };

            for (const eachSelector of eachParsedRule.selectors!) {
              try {
                const selector = specificity.calculate(eachSelector)[0];
                selector.selectorAST = selectorParser.parse(eachSelector);
                eachRule.selectors.push(selector);
                selector.rule = eachRule;
              } catch {
                console.log(`Error parsing selector: ${eachSelector}`);
              }
            }

            for (const eachDeclaration of eachParsedRule.declarations!) {
              try {
                eachRule.declarations[eachDeclaration.property!] = parsePropertyValue(eachDeclaration.property!, eachDeclaration.value);
              } catch {
                console.log(`Error parsing property: ${eachDeclaration.property} value: ${eachDeclaration.value}`);
              }
            }

            this.idsToRules.set(eachRule.id, eachRule);
            rulesList.push(eachRule);
          }
        }
      }
    });

    let declarationOrder = 0;
    for (const eachRule of rulesList) {
      for (const eachSelector of eachRule.selectors) {
        eachSelector.declarationOrder = declarationOrder++;
        this.sortedSelectors.push(eachSelector);
      }
    }
    this.sortedSelectors.sort(function(a, b) {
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

  getStyleForElement(element: StyledElement | string): ComputedStyle {
    return this.getStyleForKey(this.getStyleKeyForElement(element));
  }

  getStyleKeyForElement(element: StyledElement | string | null | undefined): string | null {
    const matches: string[] = [];
    try {
      for (const eachSelector of this.sortedSelectors) {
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

  getStyleForKey(key: string | null): ComputedStyle {
    let style = this.computedStylesToKeys.get(key);
    if (!style) {
      style = {};
      if (key) {
        for (const eachRuleID of key.split(',')) {
          const declarations = this.idsToRules.get(eachRuleID)?.declarations;
          if (declarations) {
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

  getComputedStyleForElement(element: StyledElement | string, cache?: Record<string, ComputedStyle>): ComputedStyle {
    return this.getComputedStyleForKeyPath(this.getComputedStyleKeyPathForElement(element, cache)!, cache);
  }

  getComputedStyleKeyPathForElement(element: StyledElement | string | null, cache?: Record<string, ComputedStyle>): string | null {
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
    const key = this.getStyleKeyForElement(element) ?? '*';
    if (element.parentNode) {
      element.computedStyleKeyPath = `${this.getComputedStyleKeyPathForElement(element.parentNode, cache)}>${key}`;
    } else {
      element.computedStyleKeyPath = key;
    }
    return element.computedStyleKeyPath;
  }

  getComputedStyleForKeyPath(keyPath: string, cache?: Record<string, ComputedStyle>): ComputedStyle {
    let computedStyle = cache != null ? cache[keyPath] : undefined;
    if (!computedStyle) {
      const keyPathItems = keyPath.split('>');
      computedStyle = Object.assign({}, this.getStyleForKey(keyPathItems.pop()!));
      if (keyPathItems.length) {
        // NOTE: Preserved from the original — the recursive call doesn't
        // forward `cache`, so ancestor key paths are recomputed uncached.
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

  static matchesSelector(selector: Selector | string, element: StyledElement | string | null | undefined): boolean {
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

    const rule1 = (selector as RuleSet).rule;
    const rule2 = rule1.rule;

    if (rule2) {
      const rules = [rule1, rule2];

      let each = rule2.rule;
      while (each) {
        rules.push(each);
        each = each.rule;
      }

      for (let i = rules.length - 1; i >= 0; i--) {
        const rule = rules[i];
        // At runtime the outermost rule's nestingOperator is absent
        // (undefined), not null as the bundled types claim.
        const nesting = rule.nestingOperator as string | null | undefined;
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
      return this.matchesRule(rule1, element!);
    }
  }

  static matchesRule(rule: Rule, element: StyledElement): boolean {
    if (rule.tagName && (rule.tagName !== '*') && (rule.tagName !== element.tagName)) {
      return false;
    }

    if (rule.attrs) {
      for (const attr of rule.attrs as { name: string; operator?: string; value?: string }[]) {
        const value = (element.attributes != null ? element.attributes[attr.name] : undefined) != null ? (element.attributes != null ? element.attributes[attr.name] : undefined) : (element as unknown as Record<string, unknown>)[attr.name];

        if (value == null) {
          return false;
        }

        switch (attr.operator) {
          case undefined:
            break;
          case '=': {
            const valueString = Item.objectToAttributeValueString(value);
            if (valueString !== attr.value) {
              return false;
            }
            break;
          }
          case '^=': {
            const valueString = Item.objectToAttributeValueString(value);
            if (valueString.slice(0, attr.value!.length) !== attr.value) {
              return false;
            }
            break;
          }
          case '*=': {
            const valueString = Item.objectToAttributeValueString(value);
            if (valueString.indexOf(attr.value!) === -1) {
              return false;
            }
            break;
          }
          case '$=': {
            const valueString = Item.objectToAttributeValueString(value);
            if (valueString.slice(-attr.value!.length) !== attr.value) {
              return false;
            }
            break;
          }
          default:
            throw Error('Undefined attribute operator: #{attr.operator}');
        }
      }
    }
    return true;
  }
}

export { StyleSheet };
