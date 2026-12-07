// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

import { createParser } from 'css-selector-parser';
import type { AstRule, AstSelector } from 'css-selector-parser';
import parseColorLib from 'parse-color';
import { parse as parseCSS } from 'postcss';
import { Item } from 'birch-outline/item';
import less from './less';
import type { ComputedStyle, StyledElement } from './types';

const parseSelector = createParser({ syntax: 'selectors-3' });

// [ids, classes/attributes/pseudo-classes, types/pseudo-elements]
type Specificity = [number, number, number];

const calculateSpecificity = function(selector: AstSelector): Specificity {
  const result: Specificity = [0, 0, 0];
  for (let rule: AstRule | undefined = selector.rules[0]; rule; rule = rule.nestedRule) {
    for (const item of rule.items) {
      switch (item.type) {
        case 'Id': result[0]++; break;
        case 'ClassName': case 'Attribute': case 'PseudoClass': result[1]++; break;
        case 'TagName': case 'PseudoElement': result[2]++; break;
      }
    }
  }
  return result;
};

const compareSpecificity = (a: Specificity, b: Specificity): number => (a[0] - b[0]) || (a[1] - b[1]) || (a[2] - b[2]);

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

interface StyleRule {
  id: string;
  selectors: StyleSelector[];
  declarations: Record<string, unknown>;
}

interface StyleSelector {
  specificity: Specificity;
  selectorAST: AstSelector;
  rule: StyleRule;
  declarationOrder: number;
}

class StyleSheet {
  idsToRules: Map<string, StyleRule>;
  sortedSelectors: StyleSelector[];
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
        let parsedNodes: ReturnType<typeof parseCSS>['nodes'];
        try {
          parsedNodes = parseCSS(cssResult!.css).nodes;
        } catch {
          console.log(`Error parsing cssRules: ${cssResult!.css}`);
          parsedNodes = [];
        }

        for (const eachParsedRule of parsedNodes) {
          if (eachParsedRule.type === 'rule') {
            const eachRule: StyleRule = {
              id: `id-${nextID++}`,
              selectors: [],
              declarations: {}
            };

            for (const eachSelector of eachParsedRule.selectors) {
              try {
                const selectorAST = parseSelector(eachSelector);
                eachRule.selectors.push({
                  specificity: calculateSpecificity(selectorAST),
                  selectorAST,
                  rule: eachRule,
                  declarationOrder: 0
                });
              } catch {
                console.log(`Error parsing selector: ${eachSelector}`);
              }
            }

            for (const eachDeclaration of eachParsedRule.nodes) {
              if (eachDeclaration.type !== 'decl') {
                continue;
              }
              const value = eachDeclaration.important ? `${eachDeclaration.value} ${eachDeclaration.raws.important ?? '!important'}` : eachDeclaration.value;
              try {
                eachRule.declarations[eachDeclaration.prop] = parsePropertyValue(eachDeclaration.prop, value);
              } catch {
                console.log(`Error parsing property: ${eachDeclaration.prop} value: ${value}`);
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
    this.sortedSelectors.sort((a, b) => compareSpecificity(a.specificity, b.specificity) || (a.declarationOrder - b.declarationOrder));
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

  static matchesSelector(selector: AstSelector | string, element: StyledElement | string | null | undefined): boolean {
    if (typeof selector === 'string') {
      try {
        selector = parseSelector(selector);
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

    // Compound selectors left to right; only the child combinator is allowed.
    const rules: AstRule[] = [];
    let each: AstRule | undefined = selector.rules[0];
    while (each) {
      rules.push(each);
      each = each.nestedRule;
    }

    for (let i = rules.length - 1; i >= 0; i--) {
      const rule = rules[i];
      if ((i > 0) && (rule.combinator !== '>')) {
        throw Error(`Invalid combinator: ${rule.combinator ?? ' '}. Only ">" nesting is allowed.`);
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
  }

  // Matches tag names and attributes; other selector parts are ignored.
  static matchesRule(rule: AstRule, element: StyledElement): boolean {
    for (const item of rule.items) {
      if (item.type === 'TagName') {
        if (item.name !== element.tagName) {
          return false;
        }
      } else if (item.type === 'Attribute') {
        const value = element.attributes?.[item.name] ?? (element as unknown as Record<string, unknown>)[item.name];

        if (value == null) {
          return false;
        }

        if (item.operator === undefined) {
          continue;
        }

        const expected = item.value?.type === 'String' ? item.value.value : '';
        const valueString = Item.objectToAttributeValueString(value);
        switch (item.operator) {
          case '=':
            if (valueString !== expected) {
              return false;
            }
            break;
          case '^=':
            if (valueString.slice(0, expected.length) !== expected) {
              return false;
            }
            break;
          case '*=':
            if (valueString.indexOf(expected) === -1) {
              return false;
            }
            break;
          case '$=':
            if (valueString.slice(-expected.length) !== expected) {
              return false;
            }
            break;
          default:
            throw Error(`Undefined attribute operator: ${item.operator}`);
        }
      }
    }
    return true;
  }
}

export { StyleSheet };
