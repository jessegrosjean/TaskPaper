import { AttributedString } from 'birch-outline/src/attributed-string';
import type { Item } from 'birch-outline/src/item';
import type { SpanIndexParent } from 'birch-outline/src/span-buffer/span';
import { LineSpan } from '../line-buffer/line-span';

// The root of an item span tree is the ItemBuffer; kept structural here to
// avoid importing the containing buffer from its own span class.
type ItemBufferRoot = SpanIndexParent & {
  isUpdatingIndex?: boolean;
  beginUpdatingOutline(): void;
  endUpdatingOutline(): void;
};

class ItemSpan extends LineSpan {
  item: Item;
  bodyAttributedStringClone: AttributedString;

  constructor(item: Item) {
    // super() first (ES6 requirement); pass the param directly instead of
    // reading it back through this.item.
    super(item.bodyString);
    this.item = item;
    this.bodyAttributedStringClone = this.item.bodyAttributedString.clone();
  }

  clone(): this {
    return new (this.constructor as new (item: Item) => this)(this.item.clone(false));
  }

  /*
  Section: Characters
  */

  getLineContent(): string {
    return this.string;
  }

  // TODO(types): really returns AttributedString — LineSpan's string-typed
  // signature should widen to string | AttributedString when the line/item
  // buffers convert (C4.4). Callers only pass the result back into
  // replaceRange, which accepts both.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getLineContentSuffix(location: number): any {
    return this.bodyAttributedStringClone.attributedSubstringFromRange(location, -1);
  }

  replaceRange(location: number, length: number, text: string | AttributedString): this {
    let string;
    if (text instanceof AttributedString) {
      ({
        string
      } = text);
    } else {
      string = text;
    }

    super.replaceRange(location, length, string);

    const root = this.getRoot() as ItemBufferRoot | null;
    if (root) {
      if (!root.isUpdatingIndex) {
        root.beginUpdatingOutline();
        this.item.replaceBodyRange(location, length, text);
        root.endUpdatingOutline();
      }
    } else {
      this.item.replaceBodyRange(location, length, text);
    }

    this.bodyAttributedStringClone = this.item.bodyAttributedString.clone();
    // NOTE: The original returned the fresh bodyAttributedStringClone (a
    // decaffeinate implicit-return artifact); no caller uses the result, and
    // Span.replaceRange's contract is to return `this` for chaining.
    return this;
  }

  /*
  Section: Debug
  */

  toString(): string {
    return super.toString(this.item.id);
  }
}

export { ItemSpan };
