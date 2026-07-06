// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS103: Rewrite code to no longer use __guard__, or convert again using --optional-chaining
 * DS104: Avoid inline assignments
 * DS206: Consider reworking classes to avoid initClass
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
// Copyright (c) 2015 Jesse Grosjean. All rights reserved.

let OutlineSidebar;
import { Mutation } from 'birch-outline/src/mutation';
import { ItemPath } from 'birch-outline/src/item-path';
import { ItemPathQuery } from 'birch-outline/src/item-path-query';
import * as util from 'birch-outline/src/util';
import * as configurationOutlines from './configuration-outlines';
import { OutlineSidebarItem } from './outline-sidebar-item';
import { Emitter, CompositeDisposable } from 'event-kit';
import * as fuzzaldrinPlus from 'fuzzaldrin-plus';

import Birch from './birch';

(OutlineSidebar = (function() {
  OutlineSidebar = class OutlineSidebar {
    static initClass() {
  
      Object.defineProperty(this.prototype, 'selectedItem', {
        get() { return this._selectedItem; },
        set(sidebarItem) {
          if (typeof sidebarItem === 'string') {
            sidebarItem = this.idsToSidebarItemsMap.get(sidebarItem);
          }
  
          if (this._selectedItem !== sidebarItem) {
            this._selectedItem = sidebarItem;
            this.emitter.emit('did-change-selection', this.selectedItem);
          }
  
          if ((this._selectedItem.type === 'home') || (this._selectedItem.type === 'project')) {
            return this.outlineEditor.focusedItem = this.outlineEditor.outline.getItemForID(this._selectedItem.representedObject);
          } else {
            switch (this._selectedItem.type) {
              case 'search': case 'tag': case 'tag-value':
                return this.outlineEditor.itemPathFilter = this._selectedItem.representedObject;
            }
          }
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'validatedSelectedItem', {
        get() {
          let selectedItem;
          let {
            hoistedItem
          } = this.outlineEditor;
          let {
            focusedItem
          } = this.outlineEditor;
          const {
            itemPathFilter
          } = this.outlineEditor;
          const maintainHoistedItemWhenFilter = Birch.preferences.get('BMaintainHoistedItemWhenFiltering');
          const maintainItemPathWhenHoisting = Birch.preferences.get('BMaintainItemPathFilterWhenHoisting');
  
          // Maintain selection if still valid
          if (selectedItem = this.attachedSidebarItemForID(this.selectedItem != null ? this.selectedItem.id : undefined)) {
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
            let searchItem;
            if (searchItem = this.rootItem.find(null, null, null, itemPathFilter)) {
              return this.idsToSidebarItemsMap.get(searchItem.id);
            }
          }
  
          while (hoistedItem && !this.attachedSidebarItemForID(hoistedItem.id)) {
            hoistedItem = hoistedItem.parent;
          }
  
          return this.idsToSidebarItemsMap.get(hoistedItem.id);
        }
      }
      );
  
      /*
      Section: Items
      */
  
      Object.defineProperty(this.prototype, 'rootItem', {
        get() {
          return this.query.results[0];
        }
      });
    }

    constructor(outlineEditor) {
      this.outlineEditor = outlineEditor;
      this.emitter = new Emitter();

      this.idsToSidebarItemsMap = new Map();
      this.query = new ItemPathQuery(this.outlineEditor.outline);
      this.query.options = {debounce: 300};

      this.query.queryFunction = (outline, contextItem) => {
        const root = this.vendSidebarItem('root');

        this.homeItem = this.vendSidebarItem(outline.root.id, 'home', 'Home', outline.root.id);
        root.appendChild(this.homeItem);

        this.projectsGroup = this.vendSidebarItem('projects', 'group', 'Projects');
        root.appendChild(this.projectsGroup);

        var gatherProjectDescendants = function(item, projects) {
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
          const projectSidebarItem = this.vendSidebarItem(each.id, 'project', each.bodyContentString, each.id);
          projectSidebarItem.depth = each.depth;
          return projectSidebarItem;
        });
        if (projects.length > 0) {
          this.projectsGroup.depth = -1;
          const projectAncestorStack = [this.projectsGroup];
          for (var eachProject of Array.from(projects)) {
            var parentProject;
            while ((parentProject = projectAncestorStack[projectAncestorStack.length - 1]) && (eachProject.depth <= parentProject.depth)) {
              projectAncestorStack.pop();
            }
            parentProject.appendChild(eachProject);
            projectAncestorStack.push(eachProject);
          }
        }

        this.searchesGroup = this.vendSidebarItem('searches', 'group', 'Searches');
        root.appendChild(this.searchesGroup);

        const embeddedSearches = outline.evaluateItemPath('//@search');
        const searchesOutline = configurationOutlines.searches;
        const sharedSearches = searchesOutline.evaluateItemPath('//@search');
        const searches = embeddedSearches.concat(sharedSearches);

        if (searches.length > 0) {
          for (var eachSearchItem of Array.from(searches)) {
            var eachItemPathFilter = eachSearchItem.getAttribute('data-search');
            if (eachItemPathFilter) {
              this.searchesGroup.appendChild(this.vendSidebarItem(`search-${eachSearchItem.id}`, 'search', eachSearchItem.bodyContentString, eachItemPathFilter));
            }
          }
        }

        this.tagsGroup = this.vendSidebarItem('tags', 'group', 'Tags');
        root.appendChild(this.tagsGroup);
        for (var eachEntry of Array.from(this.getTagAttributeNamesToValues())) {
          var eachTagLabel = `@${eachEntry[0].substring(5)}`;
          var eachTagSidebarItem = this.vendSidebarItem(`tag-${eachEntry[0]}`, 'tag', eachTagLabel, eachTagLabel);
          this.tagsGroup.appendChild(eachTagSidebarItem);

          var tagValues = Array.from(eachEntry[1]);
          tagValues.sort((a, b) => a.localeCompare(b));

          for (var eachTagValue of Array.from(tagValues)) {
            if (eachTagValue) {
              var eachTagRepresentedObject = `${eachTagLabel} contains[l] \"${eachTagValue}\"`;
              eachTagSidebarItem.appendChild(this.vendSidebarItem(`tag-${eachEntry[0]}+${eachTagValue}`, 'tag-value', eachTagValue, eachTagRepresentedObject));
            }
          }
        }

        return [root, root.branchHash];
      };

      this.query.start();

      this._selectedItem = this.homeItem;

      this.subscriptions = new CompositeDisposable;

      this.subscriptions.add(this.outlineEditor.onDidChangeHoistedItem(() => this.updateSelectionIfNeeded()));
      this.subscriptions.add(this.outlineEditor.onDidChangeFocusedItem(() => this.updateSelectionIfNeeded()));
      this.subscriptions.add(this.outlineEditor.onDidChangeItemPathFilter(() => this.updateSelectionIfNeeded()));
      this.subscriptions.add(this.outlineEditor.onDidDestroy(() => this.destroy()));

      this.subscriptions.add(configurationOutlines.searches.onDidChange(() => this.query.run()));
      this.subscriptions.add(configurationOutlines.tags.onDidChange(() => this.query.run()));

      this.subscriptions.add(this.query.onDidDestroy(() => this.destroy()));
      this.subscriptions.add(this.query.onDidChange(() => {
        this._selectedItem = this.validatedSelectedItem;
        return this.emitter.emit('did-change-items');
      })
      );
    }

    destroy() {
      if (!this.destroyed) {
        this.subscriptions.dispose();
        this.emitter.emit('did-destroy');
        this.query.destroy();
        return this.destroyed = true;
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
    onDidChangeItems(callback) {
      return this.emitter.on('did-change-items', callback);
    }

    // Public: Invoke the given callback when the value of {::selectedItem}
    // changes.
    //
    // - `callback` {Function} to be called when the selection changes.
    //   - `item` Selected {SidebarItem}.
    //
    // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
    onDidChangeSelection(callback) {
      return this.emitter.on('did-change-selection', callback);
    }

    // Public: Invoke the given callback when the sidebar is destroyed.
    //
    // - `callback` {Function} to be called when the sidebar is destroyed.
    //
    // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
    onDidDestroy(callback) {
      return this.emitter.on('did-destroy', callback);
    }

    /*
    Section: Selection
    */

    shouldSelectItem(item) {
      return item.isSelectable;
    }

    singleAction() {}

    doubleAction() {
      if (this.selectedItem) {
        if (this.selectedItem.type === 'project') {
          const item = this.outlineEditor.outline.getItemForID(this.selectedItem.representedObject);
          if (this.outlineEditor.focusedItem) {
            return this.outlineEditor.hoistedItem = item;
          } else {
            return this.outlineEditor.focusedItem = item;
          }
        } else {
          switch (this.selectedItem.type) {
            case 'search': case 'tag': case 'tag-value':
              return this.outlineEditor.itemPathFilter = this._selectedItem.representedObject;
          }
        }
      }
    }

    updateSelectionIfNeeded() {
      const {
        validatedSelectedItem
      } = this;
      if (this.selectedItem !== validatedSelectedItem) {
        this._selectedItem = validatedSelectedItem;
        return this.emitter.emit('did-change-selection', this.selectedItem);
      }
    }

    persistentIDForItemID(id) {
      let item;
      if (id == null) {
        return;
      }

      if ((item = this.outlineEditor.outline.getItemForID(id))) {
        return item.branchContentID;
      } else {
        return id;
      }
    }

    itemIDForPersistentID(id) {
      let item;
      if ((item = this.outlineEditor.outline.getItemForBranchContentID(id))) {
        return item.id;
      } else {
        return id;
      }
    }

    reloadImmediate() {
      return this.query.run();
    }

    matchItemFromIDs(itemIDs, searchString) {
      let matchScore = 0;
      let matchItem = null;
      for (var eachID of Array.from(itemIDs)) {
        var each = this.idsToSidebarItemsMap.get(eachID);
        var eachScore = fuzzaldrinPlus.score(each.title, searchString);
        if (eachScore > matchScore) {
          matchScore = eachScore;
          matchItem = each;
        }
      }
      return matchItem;
    }

    attachedSidebarItemForID(id) {
      if (!id) {
        return null;
      } else {
        const item = this.idsToSidebarItemsMap.get(id);
        if ((item != null ? item.root : undefined) === this.rootItem) {
          return item;
        } else {
          return null;
        }
      }
    }

    vendSidebarItem(id, type, title, representedObject) {
      let item;
      if (item = this.idsToSidebarItemsMap.get(id)) {
        util.assert(item.type === type, 'type for id should never change');
        item.reInit(title, representedObject);
      } else {
        item = new OutlineSidebarItem(id, type, title, representedObject);
        this.idsToSidebarItemsMap.set(id, item);
      }

      return item;
    }

    /*
    Section: Search Items
    */

    searchItemForID(id) {
      let left;
      const itemID = id.substring(7);
      return (left = this.outlineEditor.outline.getItemForID(itemID)) != null ? left : configurationOutlines.searches.getItemForID(itemID);
    }

    updateSearchItem(id, label, search, embedded) {
      let left;
      const documentOutline = this.outlineEditor.outline;
      const itemID = id.substring(7);
      let item = (left = documentOutline.getItemForID(itemID)) != null ? left : configurationOutlines.searches.getItemForID(itemID);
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
        return this.insertSearchItem(outline, item);
      }
    }

    createSearchItem(label, search, embedded, referenceID) {
      if (referenceID == null) { referenceID = ''; }
      const outline = embedded ? this.outlineEditor.outline : configurationOutlines.searches;
      const item = outline.createItem(label);
      item.setAttribute('data-search', search);
      const referenceItemID = referenceID.substring(7);
      return this.insertSearchItem(outline, item, outline.getItemForID(referenceItemID));
    }

    insertSearchItem(outline, item, referenceItem) {
      if (referenceItem) {
        return referenceItem.parent.insertChildrenBefore(item, referenceItem);
      } else {
        let last;
        const embeddedSearches = outline.evaluateItemPath('//@search');
        if (last = embeddedSearches.pop()) {
          return last.parent.insertChildrenBefore(item, last.nextSibling);
        } else {
          const searchesProject = outline.createItem('Searches:');
          searchesProject.appendChildren(item);
          return outline.root.appendChildren(searchesProject);
        }
      }
    }

    /*
    Section: Tag Items
    */

    getTagAttributeNamesToValues() {
      let left, left1;
      const tagsOutline = configurationOutlines.tags;
      const includeTags = (left = __guard__(tagsOutline.evaluateItemPath('/project Include Tags')[0], x => x.attributeNames)) != null ? left : [];
      const excludeTags = (left1 = __guard__(tagsOutline.evaluateItemPath('/project Exclude Tags')[0], x1 => x1.attributeNames)) != null ? left1 : [];
      const tagsToValues = this.outlineEditor.outline.getTagAttributeNamesToValues(includeTags, excludeTags);
      return tagsToValues.filter(entry => entry[0] !== 'data-type');
    }
  };
  OutlineSidebar.initClass();
  return OutlineSidebar;
})());

function __guard__(value, transform) {
  return (typeof value !== 'undefined' && value !== null) ? transform(value) : undefined;
}

export { OutlineSidebar };
