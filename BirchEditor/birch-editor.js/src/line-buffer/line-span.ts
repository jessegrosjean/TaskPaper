// (The original destructured a dead `Itme` binding here — a typo'd `Item`
// that was never used; dropped during the ESM conversion.)
import { Span } from 'birch-outline/src/span-buffer/span';
import { assert } from 'birch-outline/src/util';

class LineSpan extends Span {

  getLineContent(): string {
    return this.string;
  }

  getLineContentSuffix(location: number): string {
    return this.getLineContent().substr(location);
  }

  getLength(): number {
    return this.string.length + 1;
  }

  getString(): string {
    return this.getLineContent() + '\n';
  }

  setString(string?: string | null): this {
    if (string == null) { string = ''; }
    assert(string.indexOf('\n') === -1);
    return super.setString(string);
  }

  deleteRange(location: number, length: number): this {
    assert((location + length) <= this.string.length);
    return super.deleteRange(location, length);
  }

  insertString(location: number, text: string): this {
    assert(text.indexOf('\n') === -1);
    return super.insertString(location, text);
  }
}

export { LineSpan };
