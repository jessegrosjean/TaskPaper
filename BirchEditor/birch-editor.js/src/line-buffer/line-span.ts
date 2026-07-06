// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
// (The original destructured a dead `Itme` binding here — a typo'd `Item`
// that was never used; dropped during the ESM conversion.)
import { Span } from 'birch-outline/src/span-buffer/span';
import * as util from 'birch-outline/src/util';
const {
  assert
} = util;

class LineSpan extends Span {

  constructor(text) {
    super(text);
  }

  getLineContent() {
    return this.string;
  }

  getLineContentSuffix(location) {
    return this.getLineContent().substr(location);
  }

  getLength() {
    return this.string.length + 1;
  }

  getString() {
    return this.getLineContent() + '\n';
  }

  setString(string) {
    if (string == null) { string = ''; }
    assert(string.indexOf('\n') === -1);
    return super.setString(string);
  }

  deleteRange(location, length) {
    assert((location + length) <= this.string.length);
    return super.deleteRange(location, length);
  }

  insertString(location, text) {
    assert(text.indexOf('\n') === -1);
    return super.insertString(location, text);
  }
}

export { LineSpan };