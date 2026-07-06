// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS002: Fix invalid constructor
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS206: Consider reworking classes to avoid initClass
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
let OutlineSidebarItem;
import stringHash from 'string-hash';
import { ChoicePaletteItem } from './choice-palette-item';

(OutlineSidebarItem = (function() {
  OutlineSidebarItem = class OutlineSidebarItem extends ChoicePaletteItem {
    static initClass() {
  
      Object.defineProperty(this.prototype, 'attributesHash', {
        get() {
          if (!this._attributesHash) {
            this._attributesHash = this._idHash;
            this._attributesHash ^= stringHash(this.title);
            this._attributesHash ^= stringHash(this.representedObject != null ? this.representedObject : '');
          }
          return this._attributesHash;
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'childrenHash', {
        get() {
          if (!this._childrenHash) {
            // Must be smarter way so that don't need to create array? If just xor
            // each._idHash problem is item order gets lost So same children in
            // different order will result in same hash.
            const childrenIDs = (Array.from(this.children).map((each) => each.id));
            childrenIDs.push(this.id); // Include parent as part of hash
            this._childrenHash = stringHash(childrenIDs.join(''));
          }
          return this._childrenHash;
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'branchHash', {
        get() {
          if (!this._branchHash) {
            this._branchHash = this.attributesHash;
            this._branchHash ^= this.childrenHash;
            for (var each of Array.from(this.children)) {
              this._branchHash ^= each.branchHash;
            }
          }
          return this._branchHash;
        }
      }
      );
    }

    constructor(id, type, title, representedObject) {
      // super() first (ES6 requirement), passing params directly;
      // ChoicePaletteItem assigns type/title/representedObject itself, so
      // the field state ends up identical.
      super(type, title, representedObject);
      this.id = id;
      this.type = type;
      this.title = title;
      this.representedObject = representedObject;
      this._idHash = stringHash(this.id);
      this.reInit(this.title, this.representedObject);
    }

    reInit(title, representedObject) {
      if (title == null) { title = ''; }
      this.title = title;
      this.representedObject = representedObject;
      this._attributesHash = null;
      this._childrenHash = null;
      this._branchHash = null;
      this.parent = null;
      for (var each of Array.from(this.children)) {
        each.parent = null;
      }
      return this.children = [];
    }

    find(id, type, title, representedObject) {
      if ((!id || (id === this.id)) && (!type || (type === this.type)) && (!title || (title === this.title)) && (!representedObject || (representedObject === this.representedObject))) {
        return this;
      }

      for (var each of Array.from(this.children)) {
        var match;
        if (match = each.find(id, type, title, representedObject)) {
          return match;
        }
      }

      return null;
    }
  };
  OutlineSidebarItem.initClass();
  return OutlineSidebarItem;
})());

export { OutlineSidebarItem };
