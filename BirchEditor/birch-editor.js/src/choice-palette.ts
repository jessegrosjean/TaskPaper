// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS205: Consider reworking code to avoid use of IIFEs
 * DS206: Consider reworking classes to avoid initClass
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

let ChoicePalette;
import { Emitter, CompositeDisposable } from 'event-kit';
import * as fuzzaldrinPlus from 'fuzzaldrin-plus';

(ChoicePalette = (function() {
  ChoicePalette = class ChoicePalette {
    static initClass() {
  
      Object.defineProperty(this.prototype, 'choicePaletteItems', {
        get() { return this._choicePaletteItems; },
        set(choicePaletteItems) {
          this._choicePaletteItems = choicePaletteItems != null ? choicePaletteItems : [];
          this._matchingChoicePaletteItems = null;
          return this._topChoicePaletteItemIndex = null;
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'filterQuery', {
        get() { return this._filterQuery; },
        set(filterQuery) {
          this._filterQuery = filterQuery != null ? filterQuery : '';
          this._matchingChoicePaletteItems = null;
          return this._topChoicePaletteItemIndex = null;
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'topChoicePaletteItemIndex', {
        get() {
          if (!this._topChoicePaletteItemIndex) {
            this.matchingChoicePaletteItems;
          }
          return this._topChoicePaletteItemIndex;
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'matchingChoicePaletteItems', {
        get() {
          if (!this._matchingChoicePaletteItems) {
            let each;
            if (this._filterQuery.length > 0) {
              this._topChoicePaletteItemIndex = -1;
              const parentsToChildren = new Map;
              let topChoiceItem = null;
              const inserted = new Set;
  
              var insertIntoTree = function(item) {
                let childrenList;
                if (inserted.has(item)) {
                  return;
                }
                if (!item) {
                  inserted.add(null);
                  return;
                }
                const parent = item.parent != null ? item.parent : null;
                insertIntoTree(parent);
                if (!(childrenList = parentsToChildren.get(parent))) {
                  childrenList = [];
                  parentsToChildren.set(parent, childrenList);
                }
                childrenList.push(item);
                return inserted.add(item);
              };
  
              var flattenTree = function(children, results) {
                if (!children) { return; }
                return (() => {
                  const result = [];
                  for (var each of Array.from(children)) {
                    results.push(each);
                    result.push(flattenTree(parentsToChildren.get(each), results));
                  }
                  return result;
                })();
              };
  
              const matches = fuzzaldrinPlus.filter(this.choicePaletteItems, this.filterQuery, {key: this.filterKey});
              for (each of Array.from(matches)) {
                if (each.isSelectable) {
                  if (topChoiceItem == null) { topChoiceItem = each; }
                  insertIntoTree(each);
                }
              }
  
              this._matchingChoicePaletteItems = [];
              flattenTree(parentsToChildren.get(null), this._matchingChoicePaletteItems);
              this._topChoicePaletteItemIndex = this._matchingChoicePaletteItems.indexOf(topChoiceItem);
            } else {
              this._matchingChoicePaletteItems = this.choicePaletteItems;
              this._topChoicePaletteItemIndex = -1;
              for (let index = 0; index < this._matchingChoicePaletteItems.length; index++) {
                each = this._matchingChoicePaletteItems[index];
                if (each.isSelectable && (this._topChoicePaletteItemIndex === -1)) {
                  this._topChoicePaletteItemIndex = index;
                }
              }
            }
          }
          return this._matchingChoicePaletteItems;
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'numberOfMatchingChoicePaletteItems',
        {get() { return this.matchingChoicePaletteItems.length; }});
    }

    constructor(filterKey) {
      this.filterKey = filterKey;
      this._filterQuery = '';
      this._choicePaletteItems = [];
      this._matchingChoicePaletteItems = [];
      this._topChoicePaletteItemIndex = null;
    }

    matchingChoicePaletteItemAtIndex(index) {
      const choicePaletteItem = this.matchingChoicePaletteItems[index];
      choicePaletteItem.titleMatchIndexes = fuzzaldrinPlus.match(choicePaletteItem.title, this.filterQuery);
      return choicePaletteItem;
    }
  };
  ChoicePalette.initClass();
  return ChoicePalette;
})());

export { ChoicePalette };
