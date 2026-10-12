// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

import { ItemPathQuery } from 'birch-outline/src/item-path-query';
import type { ItemPathQueryFunction } from 'birch-outline/src/item-path-query';
import type { Outline } from 'birch-outline/src/outline';
import type { Item } from 'birch-outline/src/item';
import { assert } from 'birch-outline/src/util';
import * as configurationOutlines from './configuration-outlines';
import { OutlineSidebarItem } from './outline-sidebar-item';
import { Emitter, CompositeDisposable, Disposable } from 'event-kit';
import * as fuzzaldrinPlus from 'fuzzaldrin-plus';

import type { OutlineEditor } from './outline-editor';
type OutlineEditorLike = OutlineEditor;

// Project rows carry the source item's depth as an expando used only while
// rebuilding the sidebar tree in the query function.
type DepthSidebarItem = OutlineSidebarItem & { depth: number };

class OutlineSidebar {
  outlineEditor: OutlineEditorLike;
  emitter: Emitter;
  idsToSidebarItemsMap: Map<string, OutlineSidebarItem>;
  query: ItemPathQuery;
  homeItem?: OutlineSidebarItem;
  projectsGroup?: OutlineSidebarItem;
  searchesGroup?: OutlineSidebarItem;
  tagsGroup?: OutlineSidebarItem;
  subscriptions: CompositeDisposable;
  destroyed?: boolean;
  _selectedItem: OutlineSidebarItem | undefined;

  constructor(outlineEditor: OutlineEditorLike) {
    this.outlineEditor = outlineEditor;
    this.emitter = new Emitter();

    this.idsToSidebarItemsMap = new Map();
    this.query = new ItemPathQuery(this.outlineEditor.outline);
    this.query.options = {debounce: 300};

    // The sidebar reuses ItemPathQuery's plumbing (debounce, change events,
    // shallowArrayEqual change detection) with a non-Item payload: results
    // really carry [rootSidebarItem, branchHash]. The hash is what makes
    // change detection fire when the reused root's contents change — hence
    // the documented cast.
    this.query.queryFunction = ((outline: Outline) => {
      const root = this.vendSidebarItem('root');

      const homeItem = this.vendSidebarItem(outline.root.id, 'home', 'Home', outline.root.id);
      this.homeItem = homeItem;
      root.appendChild(homeItem);

      const projectsGroup = this.vendSidebarItem('projects', 'group', 'Projects') as DepthSidebarItem;
      this.projectsGroup = projectsGroup;
      root.appendChild(projectsGroup);

      const gatherProjectDescendants = function(item: Item, projects?: Item[]): Item[] {
        if (projects == null) { projects = []; }
        let child = item.firstChild;
        while (child) {
          if (child.getAttribute('data-type') === 'project') {
            projects.push(child);
            gatherProjectDescendants(child, projects);
          }
          child = child.nextSibling;
        }
        return projects;
      };

      const projects = gatherProjectDescendants(outline.root).map(each => {
        const projectSidebarItem = this.vendSidebarItem(each.id, 'project', each.bodyContentString, each.id) as DepthSidebarItem;
        projectSidebarItem.depth = each.depth;
        return projectSidebarItem;
      });
      if (projects.length > 0) {
        projectsGroup.depth = -1;
        const projectAncestorStack: DepthSidebarItem[] = [projectsGroup];
        for (const eachProject of projects) {
          let parentProject;
          while ((parentProject = projectAncestorStack[projectAncestorStack.length - 1]) && (eachProject.depth <= parentProject.depth)) {
            projectAncestorStack.pop();
          }
          parentProject!.appendChild(eachProject);
          projectAncestorStack.push(eachProject);
        }
      }

      const searchesGroup = this.vendSidebarItem('searches', 'group', 'Searches');
      this.searchesGroup = searchesGroup;
      root.appendChild(searchesGroup);

      const embeddedSearches = outline.evaluateItemPath('//@search');
      const searchesOutline = configurationOutlines.searches;
      const sharedSearches = searchesOutline.evaluateItemPath('//@search');
      const searches = embeddedSearches.concat(sharedSearches);

      if (searches.length > 0) {
        for (const eachSearchItem of searches) {
          const eachItemPathFilter = eachSearchItem.getAttribute('data-search');
          if (eachItemPathFilter) {
            searchesGroup.appendChild(this.vendSidebarItem(`search-${eachSearchItem.id}`, 'search', eachSearchItem.bodyContentString, eachItemPathFilter));
          }
        }
      }

      const tagsGroup = this.vendSidebarItem('tags', 'group', 'Tags');
      this.tagsGroup = tagsGroup;
      root.appendChild(tagsGroup);
      for (const eachEntry of this.getTagAttributeNamesToValues()) {
        const eachTagLabel = `@${eachEntry[0].substring(5)}`;
        const eachTagSidebarItem = this.vendSidebarItem(`tag-${eachEntry[0]}`, 'tag', eachTagLabel, eachTagLabel);
        tagsGroup.appendChild(eachTagSidebarItem);

        const tagValues = Array.from(eachEntry[1]) as string[];
        tagValues.sort((a, b) => a.localeCompare(b));

        for (const eachTagValue of tagValues) {
          if (eachTagValue) {
            const eachTagRepresentedObject = `${eachTagLabel} contains[l] "${eachTagValue}"`;
            eachTagSidebarItem.appendChild(this.vendSidebarItem(`tag-${eachEntry[0]}+${eachTagValue}`, 'tag-value', eachTagValue, eachTagRepresentedObject));
          }
        }
      }

      return [root, root.branchHash];
    }) as unknown as ItemPathQueryFunction;

    this.query.start();

    this._selectedItem = this.homeItem;

    this.subscriptions = new CompositeDisposable();

    this.subscriptions.add(this.outlineEditor.onDidChangeHoistedItem(() => this.updateSelectionIfNeeded()));
    this.subscriptions.add(this.outlineEditor.onDidChangeFocusedItem(() => this.updateSelectionIfNeeded()));
    this.subscriptions.add(this.outlineEditor.onDidChangeItemPathFilter(() => this.updateSelectionIfNeeded()));
    this.subscriptions.add(this.outlineEditor.onDidDestroy(() => this.destroy()));

    this.subscriptions.add(configurationOutlines.searches.onDidChange(() => this.query.run()));
    this.subscriptions.add(configurationOutlines.tags.onDidChange(() => this.query.run()));

    this.subscriptions.add(this.query.onDidDestroy(() => this.destroy()));
    this.subscriptions.add(this.query.onDidChange(() => {
      this._selectedItem = this.validatedSelectedItem;
      this.emitter.emit('did-change-items');
    })
    );
  }

  get selectedItem(): OutlineSidebarItem | undefined {
    return this._selectedItem;
  }

  set selectedItem(sidebarItem: OutlineSidebarItem | string | undefined) {
    if (typeof sidebarItem === 'string') {
      sidebarItem = this.idsToSidebarItemsMap.get(sidebarItem);
    }

    if (this._selectedItem !== sidebarItem) {
      this._selectedItem = sidebarItem;
      this.emitter.emit('did-change-selection', this.selectedItem);
    }

    if ((this._selectedItem!.type === 'home') || (this._selectedItem!.type === 'project')) {
      this.outlineEditor.focusedItem = this.outlineEditor.outline.getItemForID(this._selectedItem!.representedObject!);
    } else {
      switch (this._selectedItem!.type) {
        case 'search': case 'tag': case 'tag-value':
          this.outlineEditor.itemPathFilter = this._selectedItem!.representedObject;
      }
    }
  }

  get validatedSelectedItem(): OutlineSidebarItem | undefined {
    let { hoistedItem, focusedItem } = this.outlineEditor;
    const { itemPathFilter } = this.outlineEditor;
    // NOTE: The original also read the BMaintainHoistedItemWhenFiltering and
    // BMaintainItemPathFilterWhenHoisting preferences here and never used
    // them — dead reads, dropped.

    // Maintain selection if still valid
    const selectedItem = this.attachedSidebarItemForID(this.selectedItem != null ? this.selectedItem.id : undefined);
    if (selectedItem) {
      if (selectedItem.representedObject === (focusedItem != null ? focusedItem.id : undefined)) {
        return selectedItem;
      }
      if (selectedItem.representedObject === itemPathFilter) {
        return selectedItem;
      }
    }

    // Find new selection, matching focused items
    if (focusedItem) {
      while (focusedItem && !this.attachedSidebarItemForID(focusedItem.id)) {
        focusedItem = focusedItem.parent;
      }
      if (focusedItem) {
        return this.idsToSidebarItemsMap.get(focusedItem.id);
      }
    }

    // Find new selection, matching search items
    if (itemPathFilter) {
      const searchItem = this.rootItem.find(null, null, null, itemPathFilter);
      if (searchItem) {
        return this.idsToSidebarItemsMap.get(searchItem.id);
      }
    }

    let each: typeof hoistedItem | null = hoistedItem;
    while (each && !this.attachedSidebarItemForID(each.id)) {
      each = each.parent;
    }

    // Faithful to the original: a null walk result throws here, as it always
    // did when no ancestor sidebar item exists.
    return this.idsToSidebarItemsMap.get(each!.id);
  }

  /*
  Section: Items
  */

  get rootItem(): OutlineSidebarItem {
    // See the queryFunction cast note: results[0] is the vended sidebar root.
    return this.query.results[0] as unknown as OutlineSidebarItem;
  }

  destroy(): void {
    if (!this.destroyed) {
      this.subscriptions.dispose();
      this.emitter.emit('did-destroy');
      this.query.destroy();
      this.destroyed = true;
    }
  }

  /*
  Section: Events
  */

  // Public: Invoke the given callback when the value (or descendent value) of
  // {::rootItem} changes.
  //
  // - `callback` {Function} to be called when there is a change.
  //   - `root` Root {SidebarItem}.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidChangeItems(callback: () => void): Disposable {
    return this.emitter.on('did-change-items', callback);
  }

  // Public: Invoke the given callback when the value of {::selectedItem}
  // changes.
  //
  // - `callback` {Function} to be called when the selection changes.
  //   - `item` Selected {SidebarItem}.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidChangeSelection(callback: (item?: OutlineSidebarItem) => void): Disposable {
    return this.emitter.on('did-change-selection', callback);
  }

  // Public: Invoke the given callback when the sidebar is destroyed.
  //
  // - `callback` {Function} to be called when the sidebar is destroyed.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidDestroy(callback: () => void): Disposable {
    return this.emitter.on('did-destroy', callback);
  }

  /*
  Section: Selection
  */

  shouldSelectItem(item: OutlineSidebarItem): boolean {
    return item.isSelectable;
  }

  singleAction(): void {}

  doubleAction(): void {
    if (this.selectedItem) {
      if (this.selectedItem.type === 'project') {
        const item = this.outlineEditor.outline.getItemForID(this.selectedItem.representedObject!);
        if (this.outlineEditor.focusedItem) {
          this.outlineEditor.hoistedItem = item;
        } else {
          this.outlineEditor.focusedItem = item;
        }
      } else {
        switch (this.selectedItem.type) {
          case 'search': case 'tag': case 'tag-value':
            this.outlineEditor.itemPathFilter = this._selectedItem!.representedObject;
        }
      }
    }
  }

  // Title of the saved search whose query is the editor's filter, shown in
  // place of the query while the search bar isn't focused.
  get itemPathFilterLabel(): string | undefined {
    const item = this.validatedSelectedItem;
    if ((item != null) && (item.type === 'search') && (item.representedObject === this.outlineEditor.itemPathFilter)) {
      return item.title;
    }
    return undefined;
  }

  updateSelectionIfNeeded(): void {
    const {
      validatedSelectedItem
    } = this;
    if (this.selectedItem !== validatedSelectedItem) {
      this._selectedItem = validatedSelectedItem;
      this.emitter.emit('did-change-selection', this.selectedItem);
    }
  }

  persistentIDForItemID(id?: string | null): string | undefined {
    if (id == null) {
      return;
    }

    const item = this.outlineEditor.outline.getItemForID(id);
    if (item) {
      return item.branchContentID;
    } else {
      return id;
    }
  }

  itemIDForPersistentID(id: string): string {
    const item = this.outlineEditor.outline.getItemForBranchContentID(id);
    if (item) {
      return item.id;
    } else {
      return id;
    }
  }

  reloadImmediate(): void {
    this.query.run();
  }

  matchItemFromIDs(itemIDs: Iterable<string>, searchString: string): OutlineSidebarItem | null {
    let matchScore = 0;
    let matchItem = null;
    for (const eachID of itemIDs) {
      const each = this.idsToSidebarItemsMap.get(eachID)!;
      const eachScore = fuzzaldrinPlus.score(each.title, searchString);
      if (eachScore > matchScore) {
        matchScore = eachScore;
        matchItem = each;
      }
    }
    return matchItem;
  }

  attachedSidebarItemForID(id?: string | null): OutlineSidebarItem | null {
    if (!id) {
      return null;
    } else {
      const item = this.idsToSidebarItemsMap.get(id);
      if ((item != null ? item.root : undefined) === this.rootItem) {
        return item!;
      } else {
        return null;
      }
    }
  }

  vendSidebarItem(id: string, type?: string, title?: string, representedObject?: string | null): OutlineSidebarItem {
    let item = this.idsToSidebarItemsMap.get(id);
    if (item) {
      assert(item.type === type, 'type for id should never change');
      item.reInit(title, representedObject);
    } else {
      // The root row is vended with no type/title — the original passed
      // undefined straight through, so the non-null asserts change nothing
      // at runtime.
      item = new OutlineSidebarItem(id, type!, title!, representedObject);
      this.idsToSidebarItemsMap.set(id, item);
    }

    return item;
  }

  /*
  Section: Search Items
  */

  searchItemForID(id: string): Item | undefined {
    const itemID = id.substring(7);
    return this.outlineEditor.outline.getItemForID(itemID) ?? configurationOutlines.searches.getItemForID(itemID);
  }

  updateSearchItem(id: string, label: string, search: string, embedded: boolean): void {
    const documentOutline = this.outlineEditor.outline;
    const itemID = id.substring(7);
    let item = (documentOutline.getItemForID(itemID) ?? configurationOutlines.searches.getItemForID(itemID))!;
    item.outline.groupUndoAndChanges(function() {
      item.bodyContentString = label;
      item.setAttribute('data-search', search);
      if (embedded && (item.outline !== documentOutline)) {
        return item.removeFromParent();
      } else if (!embedded && (item.outline !== configurationOutlines.searches)) {
        return item.removeFromParent();
      }
    });
    if (!item.parent) {
      const outline = embedded ? documentOutline : configurationOutlines.searches;
      item = outline.importItem(item, true);
      this.insertSearchItem(outline, item);
    }
  }

  createSearchItem(label: string, search: string, embedded: boolean, referenceID?: string | null): void {
    if (referenceID == null) { referenceID = ''; }
    const outline = embedded ? this.outlineEditor.outline : configurationOutlines.searches;
    const item = outline.createItem(label);
    item.setAttribute('data-search', search);
    const referenceItemID = referenceID.substring(7);
    this.insertSearchItem(outline, item, outline.getItemForID(referenceItemID));
  }

  insertSearchItem(outline: Outline, item: Item, referenceItem?: Item | null): void {
    if (referenceItem) {
      referenceItem.parent!.insertChildrenBefore(item, referenceItem);
    } else {
      const embeddedSearches = outline.evaluateItemPath('//@search');
      const last = embeddedSearches.pop();
      if (last) {
        last.parent!.insertChildrenBefore(item, last.nextSibling);
      } else {
        const searchesProject = outline.createItem('Searches:');
        searchesProject.appendChildren(item);
        outline.root.appendChildren(searchesProject);
      }
    }
  }

  /*
  Section: Tag Items
  */

  getTagAttributeNamesToValues(): [string, Set<unknown>][] {
    const tagsOutline = configurationOutlines.tags;
    const includeTags = tagsOutline.evaluateItemPath('/project Include Tags')[0]?.attributeNames ?? [];
    const excludeTags = tagsOutline.evaluateItemPath('/project Exclude Tags')[0]?.attributeNames ?? [];
    const tagsToValues: [string, Set<unknown>][] = this.outlineEditor.outline.getTagAttributeNamesToValues(includeTags, excludeTags);
    return tagsToValues.filter(entry => entry[0] !== 'data-type');
  }
}

export { OutlineSidebar };
