// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * DS206: Consider reworking classes to avoid initClass
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
let ChoicePaletteItem;
(ChoicePaletteItem = (function() {
  ChoicePaletteItem = class ChoicePaletteItem {
    static initClass() {
  
      Object.defineProperty(this.prototype, 'root', {
        get() {
          let each = this;
          while (each.parent) {
            if (each.parent.children.indexOf(each) !== -1) {
              each = each.parent;
            } else {
              return each;
            }
          }
          return each;
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'isGroup', {
        get() {
          return this.type === 'group';
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'isSelectable', {
        get() {
          return (this.type !== 'group') && (this.type !== 'label');
        }
      }
      );
    }

    constructor(type, title, representedObject) {
      this.type = type;
      this.title = title;
      this.representedObject = representedObject;
      this.parent = null;
      this.children = [];
    }

    appendChild(child) {
      child.parent = this;
      return this.children.push(child);
    }
  };
  ChoicePaletteItem.initClass();
  return ChoicePaletteItem;
})());

export { ChoicePaletteItem };
