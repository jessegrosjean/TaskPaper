// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS002: Fix invalid constructor
 * DS102: Remove unnecessary code created because of implicit returns
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
import { AttributedString } from 'birch-outline/src/attributed-string';
import { LineSpan } from '../line-buffer/line-span';

class ItemSpan extends LineSpan {

  constructor(item) {
    // super() first (ES6 requirement); pass the param directly instead of
    // reading it back through this.item.
    super(item.bodyString);
    this.item = item;
    this.bodyAttributedStringClone = this.item.bodyAttributedString.clone();
  }

  clone() {
    return new this.constructor(this.item.clone(false));
  }

  /*
  Section: Characters
  */

  getLineContent() {
    return this.string;
  }

  getLineContentSuffix(location) {
    return this.bodyAttributedStringClone.attributedSubstringFromRange(location, -1);
  }

  replaceRange(location, length, text) {
    let root, string;
    if (text instanceof AttributedString) {
      ({
        string
      } = text);
    } else {
      string = text;
    }

    super.replaceRange(location, length, string);

    if (root = this.getRoot()) {
      if (!root.isUpdatingIndex) {
        root.beginUpdatingOutline();
        this.item.replaceBodyRange(location, length, text);
        root.endUpdatingOutline();
      }
    } else {
      this.item.replaceBodyRange(location, length, text);
    }

    return this.bodyAttributedStringClone = this.item.bodyAttributedString.clone();
  }

  /*
  Section: Debug
  */

  toString() {
    return super.toString(this.item.id);
  }
}

export { ItemSpan };