// Structural view of the parent side of the span tree (SpanLeaf/SpanBranch/
// SpanBuffer) — declared here so the base span doesn't import upper layers.
export interface SpanIndexParent {
  length: number;
  height: number;
  indexParent: SpanIndexParent | null;
  isRoot?: boolean;
  getLocation(child: unknown): number;
  getYOffset(child: unknown): number;
  getSpanIndex(child: unknown): number;
}

export class Span {
  string: string;
  indexParent: SpanIndexParent | null;
  height?: number;

  constructor(string?: string | null) {
    if (string == null) { string = ''; }
    this.string = string;
    this.indexParent = null;
  }

  clone(): this {
    return new (this.constructor as new (string?: string) => this)(this.string);
  }

  split(location: number): this | null {
    if ((location === 0) || (location === this.getLength())) {
      return null;
    }

    const clone = this.clone();
    clone.deleteRange(0, location);
    this.deleteRange(location, this.getLength() - location);
    return clone;
  }

  mergeWithSpan(_span: Span): boolean {
    return false;
  }

  /*
  Section: Characters
  */

  getLocation(): number {
    return this.indexParent!.getLocation(this) || 0;
  }

  getLength(): number {
    return this.string.length;
  }

  getEnd(): number {
    return this.getLocation() + this.getLength();
  }

  getString(): string {
    return this.string;
  }

  setString(string?: string | null): this {
    if (string == null) { string = ''; }
    // Original CoffeeScript called a bare `replaceRange` here (a
    // ReferenceError if ever invoked — no caller exists); this is the
    // evident intent.
    return this.replaceRange(0, this.getLength(), string);
  }

  deleteRange(location: number, length: number): this {
    return this.replaceRange(location, length, '');
  }

  insertString(location: number, string: string): this {
    return this.replaceRange(location, 0, string);
  }

  appendString(string: string): this {
    return this.insertString(this.getLength(), string);
  }

  replaceRange(location: number, length: number, string: string): this {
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

  getYOffset(): number {
    return this.indexParent!.getYOffset(this) || 0;
  }

  getHeight(): number {
    return this.height != null ? this.height : 10;
  }

  setHeight(height?: number | null): this {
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

  getRoot(): SpanIndexParent | null {
    let each = this.indexParent;
    while (each) {
      if (each.isRoot) {
        return each;
      }
      each = each.indexParent;
    }
    return null;
  }

  getSpanIndex(): number {
    return this.indexParent!.getSpanIndex(this);
  }

  getSpanCount(): number {
    return 1;
  }

  /*
  Section: Debug
  */

  toString(extra?: string): string {
    if (extra) {
      return `(${this.getString()}/${extra})`;
    } else {
      return `(${this.getString()})`;
    }
  }
}
