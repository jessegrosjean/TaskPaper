// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * DS206: Consider reworking classes to avoid initClass
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
let OutlineEditorNative;
import * as util from 'birch-outline/src/util';
const {
  assert
} = util;

(OutlineEditorNative = (function() {
  OutlineEditorNative = class OutlineEditorNative {
    static initClass() {
  
      Object.defineProperty(this.prototype, 'isEditing',
        {get() { return this.editing > 0; }});
  
      Object.defineProperty(this.prototype, 'visibleRect', {
        get() {
          return {x: 0, y: beforeY, width: 100, height: 0};
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'scrollPoint', {
        get() {
          return {x: 0, y: 0};
        },
        set(scrollPoint) {
          return this._setScrollPoint(scrollPoint);
        }
      }
      );
  
      Object.defineProperty(this.prototype, 'selectedRange', {
        get() {
          this._selectedRange.location = Math.min(this._selectedRange.location, this.text.length);
          this._selectedRange.length = Math.min(this._selectedRange.length, this.text.length - this._selectedRange.location);
          return this._selectedRange;
        },
        set(selectedRange) {
          return this._setSelectedRange(selectedRange);
        }
      }
      );
    }
    constructor(editor, text) {
      this.editor = editor;
      if (text == null) { text = ''; }
      this.text = text;
      this.editing = 0;
      this.selectedRange = {
        location: 0,
        length: 0
      };
    }

    _setScrollPoint(scrollPoint) { // for spy
      return assert(this.editing === 0, 'cant be editing when set scrollPoint');
    }

    _setSelectedRange(_selectedRange) { // for spy
      this._selectedRange = _selectedRange;
      this.validateRange(this._selectedRange);
      assert(this.editing === 0, 'cant be editing when set selectedRange');
      return this.editor.emitter.emit('did-change-selection');
    }

    getRectForRange(range) {
      this.validateRange(range);
      assert(this.editing === 0, 'cant be editing when getRectForRange');
      const beforeRange = this.text.substr(0, range.location);
      const beforeY = (beforeRange.split('\n').length - 1) * 10;
      const inRange = this.text.substr(range.location, range.length);
      const inHeight = inRange.split('\n').length * 10;
      return {x: 0, y: beforeY, width: 100, height: inHeight};
    }

    getCharacterIndexForPoint(point) {
      return Math.floor(Math.random() * this.text.length);
    }

    scrollRangeToVisible(range) {
      assert(this.editing === 0, 'cant be editing when scrollRangeToVisible');
      this.validateRange(range);
      const rect = this.getRectForRange(range);
      return this.scrollPoint = {x: rect.x, y: rect.y};
    }

    invalidateRestorableState() {}

    beginEditing() {
      return this.editing++;
    }

    setHoistedItem(item) {}

    invalidateRange(range) {
      assert(this.editing > 0, 'must be editing when invalidateItem');
      return this.validateRange(range);
    }

    replaceCharactersInRangeWithString(range, text) {
      this.validateRange(range);
      assert(this.editing > 0, 'must be editing when replaceCharactersInRangeWithString');
      return this.text = this.text.substring(0, range.location) + text + this.text.substring(range.location + range.length);
    }

    endEditing() {
      this.editing--;
      if (this.editing === 0) {
        return this._didEndEditing();
      }
    }

    _didEndEditing() {} // for spy

    focus() {}

    validateRange(range) {
      assert(range.location <= this.text.length);
      return assert((range.location + range.length) <= this.text.length);
    }

    getDateFromUserDateStringTemplateCallback(placeholder, stringTemplate, callback) {
      return '1976-11-27';
    }

    getItemAttributesFromUserCallback(placeholder, callback) {
      return (typeof callback === 'function' ? callback(['data-done']) : undefined);
    }

    importRemindersWithCallback(callback) {
      return (typeof callback === 'function' ? callback(true) : undefined);
    }

    exportToRemindersWithCallback(callback) {
      return (typeof callback === 'function' ? callback(true) : undefined);
    }

    exportCopyToRemindersWithCallback(callback) {
      return (typeof callback === 'function' ? callback(true) : undefined);
    }
  };
  OutlineEditorNative.initClass();
  return OutlineEditorNative;
})());

export { OutlineEditorNative };
