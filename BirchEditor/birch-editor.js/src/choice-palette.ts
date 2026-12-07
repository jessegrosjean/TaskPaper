// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

import * as fuzzaldrinPlus from 'fuzzaldrin-plus';
import { ChoicePaletteItem } from './choice-palette-item';

class ChoicePalette {
  filterKey: string;
  _filterQuery: string;
  _choicePaletteItems: ChoicePaletteItem[];
  _matchingChoicePaletteItems: ChoicePaletteItem[] | null;
  _topChoicePaletteItemIndex: number | null;

  constructor(filterKey: string) {
    this.filterKey = filterKey;
    this._filterQuery = '';
    this._choicePaletteItems = [];
    this._matchingChoicePaletteItems = [];
    this._topChoicePaletteItemIndex = null;
  }

  get choicePaletteItems(): ChoicePaletteItem[] {
    return this._choicePaletteItems;
  }

  set choicePaletteItems(choicePaletteItems: ChoicePaletteItem[] | null) {
    this._choicePaletteItems = choicePaletteItems != null ? choicePaletteItems : [];
    this._matchingChoicePaletteItems = null;
    this._topChoicePaletteItemIndex = null;
  }

  get filterQuery(): string {
    return this._filterQuery;
  }

  set filterQuery(filterQuery: string | null) {
    this._filterQuery = filterQuery != null ? filterQuery : '';
    this._matchingChoicePaletteItems = null;
    this._topChoicePaletteItemIndex = null;
  }

  get topChoicePaletteItemIndex(): number | null {
    if (!this._topChoicePaletteItemIndex) {
      this.matchingChoicePaletteItems;  // eslint-disable-line @typescript-eslint/no-unused-expressions -- getter caches _topChoicePaletteItemIndex as a side effect
    }
    return this._topChoicePaletteItemIndex;
  }

  get matchingChoicePaletteItems(): ChoicePaletteItem[] {
    if (!this._matchingChoicePaletteItems) {
      if (this._filterQuery.length > 0) {
        this._topChoicePaletteItemIndex = -1;
        const parentsToChildren = new Map<ChoicePaletteItem | null, ChoicePaletteItem[]>();
        let topChoiceItem: ChoicePaletteItem | null = null;
        const inserted = new Set<ChoicePaletteItem | null>();

        const insertIntoTree = function(item: ChoicePaletteItem | null): void {
          if (inserted.has(item)) {
            return;
          }
          if (!item) {
            inserted.add(null);
            return;
          }
          const parent = item.parent != null ? item.parent : null;
          insertIntoTree(parent);
          let childrenList = parentsToChildren.get(parent);
          if (!childrenList) {
            childrenList = [];
            parentsToChildren.set(parent, childrenList);
          }
          childrenList.push(item);
          inserted.add(item);
        };

        const flattenTree = function(children: ChoicePaletteItem[] | undefined, results: ChoicePaletteItem[]): void {
          if (!children) { return; }
          for (const each of children) {
            results.push(each);
            flattenTree(parentsToChildren.get(each), results);
          }
        };

        const matches = fuzzaldrinPlus.filter(this.choicePaletteItems, this.filterQuery, {key: this.filterKey as keyof ChoicePaletteItem & string});
        for (const each of matches) {
          if (each.isSelectable) {
            if (topChoiceItem == null) { topChoiceItem = each; }
            insertIntoTree(each);
          }
        }

        this._matchingChoicePaletteItems = [];
        flattenTree(parentsToChildren.get(null), this._matchingChoicePaletteItems);
        this._topChoicePaletteItemIndex = this._matchingChoicePaletteItems.indexOf(topChoiceItem!);
      } else {
        this._matchingChoicePaletteItems = this.choicePaletteItems;
        this._topChoicePaletteItemIndex = -1;
        for (let index = 0; index < this._matchingChoicePaletteItems.length; index++) {
          const each = this._matchingChoicePaletteItems[index];
          if (each.isSelectable && (this._topChoicePaletteItemIndex === -1)) {
            this._topChoicePaletteItemIndex = index;
          }
        }
      }
    }
    return this._matchingChoicePaletteItems;
  }

  get numberOfMatchingChoicePaletteItems(): number {
    return this.matchingChoicePaletteItems.length;
  }

  matchingChoicePaletteItemAtIndex(index: number): ChoicePaletteItem {
    const choicePaletteItem = this.matchingChoicePaletteItems[index];
    choicePaletteItem.titleMatchIndexes = fuzzaldrinPlus.match(choicePaletteItem.title, this.filterQuery);
    return choicePaletteItem;
  }
}

export { ChoicePalette };
