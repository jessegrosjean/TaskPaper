// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
const _ = require('underscore-plus');

class Span {

  constructor(string) {
    if (string == null) { string = ''; }
    this.string = string;
    this.indexParent = null;
  }

  clone() {
    return new this.constructor(this.string);
  }

  split(location) {
    if ((location === 0) || (location === this.getLength())) {
      return null;
    }

    const clone = this.clone();
    clone.deleteRange(0, location);
    this.deleteRange(location, this.getLength() - location);
    return clone;
  }

  mergeWithSpan(span) {
    return false;
  }

  /*
  Section: Characters
  */

  getLocation() {
    return this.indexParent.getLocation(this) || 0;
  }

  getLength() {
    return this.string.length;
  }

  getEnd() {
    return this.getLocation() + this.getLength();
  }

  getString() {
    return this.string;
  }

  setString(string) {
    if (string == null) { string = ''; }
    return replaceRange(0, this.getLength(), string);
  }

  deleteRange(location, length) {
    return this.replaceRange(location, length, '');
  }

  insertString(location, string) {
    return this.replaceRange(location, 0, string);
  }

  appendString(string) {
    return this.insertString(this.getLength(), string);
  }

  replaceRange(location, length, string) {
    const delta = string.length - length;

    if ((location === 0) && (length === this.string.length)) {
      this.string = string;
    } else {
      this.string = this.string.substr(0, location) + string + this.string.slice(location + length);
    }

    if (delta) {
      let each = this.indexParent;
      while (each) {
        each.length += delta;
        each = each.indexParent;
      }
    }
    return this;
  }

  /*
  Section: Y-Offset
  */

  getYOffset() {
    return this.indexParent.getYOffset(this) || 0;
  }

  getHeight() {
    return this.height != null ? this.height : 10;
  }

  setHeight(height) {
    if (height == null) { height = 0; }
    const delta = height - this.getHeight();
    this.height = height;
    if (delta) {
      let each = this.indexParent;
      while (each) {
        each.height += delta;
        each = each.indexParent;
      }
    }
    return this;
  }

  /*
  Section: Spans
  */

  getRoot() {
    let each = this.indexParent;
    while (each) {
      if (each.isRoot) {
        return each;
      }
      each = each.indexParent;
    }
    return null;
  }

  getSpanIndex() {
    return this.indexParent.getSpanIndex(this);
  }

  getSpanCount() {
    return 1;
  }

  /*
  Section: Debug
  */

  toString(extra) {
    if (extra) {
      return `(${this.getString()}/${extra})`;
    } else {
      return `(${this.getString()})`;
    }
  }
}

module.exports = Span;