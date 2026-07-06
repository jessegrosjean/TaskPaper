import { assert } from 'birch-outline/src/util';
import type { Range } from 'birch-outline/src/types';

// JS stand-in for the Swift-side native text editor: OutlineEditor creates
// one when no real native editor is attached (headless use and the specs,
// which spy on the _-prefixed members via simple-mock). The real
// implementation lives in BirchEditor.swift; this class defines the
// protocol's shape.

interface NativeEditorHost {
  emitter: { emit(eventName: string): void };
}

interface NativeRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface NativePoint {
  x: number;
  y: number;
}

class OutlineEditorNative {
  editor: NativeEditorHost;
  text: string;
  editing: number;
  _selectedRange!: Range;

  constructor(editor: NativeEditorHost, text?: string | null) {
    this.editor = editor;
    if (text == null) { text = ''; }
    this.text = text;
    this.editing = 0;
    this.selectedRange = {
      location: 0,
      length: 0
    };
  }

  get isEditing(): boolean {
    return this.editing > 0;
  }

  get visibleRect(): NativeRect {
    // NOTE: The original returned `y: beforeY`, a free variable that exists
    // nowhere in scope — a ReferenceError on any access, in the CoffeeScript
    // too. The getter has no callers; a zero-rect stub matching the
    // scrollPoint getter is the evident intent.
    return {x: 0, y: 0, width: 100, height: 0};
  }

  get scrollPoint(): NativePoint {
    return {x: 0, y: 0};
  }

  set scrollPoint(scrollPoint: NativePoint) {
    this._setScrollPoint(scrollPoint);
  }

  get selectedRange(): Range {
    this._selectedRange.location = Math.min(this._selectedRange.location, this.text.length);
    this._selectedRange.length = Math.min(this._selectedRange.length, this.text.length - this._selectedRange.location);
    return this._selectedRange;
  }

  set selectedRange(selectedRange: Range) {
    this._setSelectedRange(selectedRange);
  }

  _setScrollPoint(_scrollPoint: NativePoint): void { // for spy
    assert(this.editing === 0, 'cant be editing when set scrollPoint');
  }

  _setSelectedRange(_selectedRange: Range): void { // for spy
    this._selectedRange = _selectedRange;
    this.validateRange(this._selectedRange);
    assert(this.editing === 0, 'cant be editing when set selectedRange');
    this.editor.emitter.emit('did-change-selection');
  }

  getRectForRange(range: Range): NativeRect {
    this.validateRange(range);
    assert(this.editing === 0, 'cant be editing when getRectForRange');
    const beforeRange = this.text.substr(0, range.location);
    const beforeY = (beforeRange.split('\n').length - 1) * 10;
    const inRange = this.text.substr(range.location, range.length);
    const inHeight = inRange.split('\n').length * 10;
    return {x: 0, y: beforeY, width: 100, height: inHeight};
  }

  getCharacterIndexForPoint(_point: NativePoint): number {
    return Math.floor(Math.random() * this.text.length);
  }

  scrollRangeToVisible(range: Range): void {
    assert(this.editing === 0, 'cant be editing when scrollRangeToVisible');
    this.validateRange(range);
    const rect = this.getRectForRange(range);
    this.scrollPoint = {x: rect.x, y: rect.y};
  }

  invalidateRestorableState(): void {}

  beginEditing(): void {
    this.editing++;
  }

  setHoistedItem(_item: unknown): void {}

  invalidateRange(range: Range): void {
    assert(this.editing > 0, 'must be editing when invalidateItem');
    this.validateRange(range);
  }

  replaceCharactersInRangeWithString(range: Range, text: string): void {
    this.validateRange(range);
    assert(this.editing > 0, 'must be editing when replaceCharactersInRangeWithString');
    this.text = this.text.substring(0, range.location) + text + this.text.substring(range.location + range.length);
  }

  endEditing(): void {
    this.editing--;
    if (this.editing === 0) {
      this._didEndEditing();
    }
  }

  _didEndEditing(): void {} // for spy

  focus(): void {}

  validateRange(range: Range): void {
    assert(range.location <= this.text.length);
    assert((range.location + range.length) <= this.text.length);
  }

  getDateFromUserDateStringTemplateCallback(_placeholder: string, _stringTemplate: string, _callback: unknown): string {
    return '1976-11-27';
  }

  getItemAttributesFromUserCallback(_placeholder: string, callback: unknown): unknown {
    return (typeof callback === 'function' ? callback(['data-done']) : undefined);
  }

  importRemindersWithCallback(callback: unknown): unknown {
    return (typeof callback === 'function' ? callback(true) : undefined);
  }

  exportToRemindersWithCallback(callback: unknown): unknown {
    return (typeof callback === 'function' ? callback(true) : undefined);
  }

  exportCopyToRemindersWithCallback(callback: unknown): unknown {
    return (typeof callback === 'function' ? callback(true) : undefined);
  }
}

export { OutlineEditorNative };
