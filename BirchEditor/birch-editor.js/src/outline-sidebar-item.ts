import stringHash from 'string-hash';
import { ChoicePaletteItem } from './choice-palette-item';

class OutlineSidebarItem extends ChoicePaletteItem {
  id: string;
  _idHash: number;
  _attributesHash: number | null = null;
  _childrenHash: number | null = null;
  _branchHash: number | null = null;

  // Refinements of the ChoicePaletteItem fields: sidebar trees are
  // homogeneous, and representedObject holds an item id or item-path filter
  // string (or nothing, for group/label rows).
  declare children: OutlineSidebarItem[];
  declare representedObject: string | null | undefined;

  constructor(id: string, type: string, title: string, representedObject?: string | null) {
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

  get attributesHash(): number {
    if (!this._attributesHash) {
      let hash = this._idHash;
      hash ^= stringHash(this.title);
      hash ^= stringHash(this.representedObject != null ? this.representedObject : '');
      this._attributesHash = hash;
    }
    return this._attributesHash;
  }

  get childrenHash(): number {
    if (!this._childrenHash) {
      // Must be smarter way so that don't need to create array? If just xor
      // each._idHash problem is item order gets lost So same children in
      // different order will result in same hash.
      const childrenIDs = this.children.map((each) => each.id);
      childrenIDs.push(this.id); // Include parent as part of hash
      this._childrenHash = stringHash(childrenIDs.join(''));
    }
    return this._childrenHash;
  }

  get branchHash(): number {
    if (!this._branchHash) {
      let hash = this.attributesHash;
      hash ^= this.childrenHash;
      for (const each of this.children) {
        hash ^= each.branchHash;
      }
      this._branchHash = hash;
    }
    return this._branchHash;
  }

  reInit(title?: string | null, representedObject?: string | null): void {
    if (title == null) { title = ''; }
    this.title = title;
    this.representedObject = representedObject;
    this._attributesHash = null;
    this._childrenHash = null;
    this._branchHash = null;
    this.parent = null;
    for (const each of this.children) {
      each.parent = null;
    }
    this.children = [];
  }

  find(id?: string | null, type?: string | null, title?: string | null, representedObject?: string | null): OutlineSidebarItem | null {
    if ((!id || (id === this.id)) && (!type || (type === this.type)) && (!title || (title === this.title)) && (!representedObject || (representedObject === this.representedObject))) {
      return this;
    }

    for (const each of this.children) {
      const match = each.find(id, type, title, representedObject);
      if (match) {
        return match;
      }
    }

    return null;
  }
}

export { OutlineSidebarItem };
