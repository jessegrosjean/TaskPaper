import type { Span, SpanIndexParent } from './span';

export interface SpanInfo {
  span: Span;
  location?: number;
  yOffset?: number;
  spanIndex: number;
  spanLocation: number;
  spanYOffset: number;
}

export class SpanLeaf implements SpanIndexParent {
  children: Span[];
  indexParent: SpanIndexParent | null;
  length: number;
  height: number;

  constructor(children: Span[]) {
    this.children = children;
    this.indexParent = null;
    let length = 0;
    let height = 0;
    for (const each of this.children) {
      each.indexParent = this;
      length += each.getLength();
      height += each.getHeight();
    }
    this.length = length;
    this.height = height;
  }

  clone(): SpanLeaf {
    const children: Span[] = [];
    for (const each of this.children) {
      children.push(each.clone());
    }
    return new (this.constructor as new (children: Span[]) => this)(children);
  }

  /*
  Section: Characters
  */

  getLength(): number {
    return this.length;
  }

  getString(): string {
    const strings: string[] = [];
    for (const each of this.children) {
      strings.push(each.getString());
    }
    return strings.join('');
  }

  getLocation(child?: Span): number {
    let length = (this.indexParent != null ? this.indexParent.getLocation(this) : undefined) || 0;
    if (child) {
      for (const each of this.children) {
        if (each === child) {
          break;
        }
        length += each.getLength();
      }
    }
    return length;
  }

  getSpanInfoAtLocation(location: number, spanIndex?: number | null, spanLocation?: number | null, spanYOffset?: number | null): SpanInfo | undefined {
    if (spanIndex == null) { spanIndex = 0; }
    if (spanLocation == null) { spanLocation = 0; }
    if (spanYOffset == null) { spanYOffset = 0; }
    for (const each of this.children) {
      const childLength = each.getLength();
      if (location > childLength) {
        location -= childLength;
        spanIndex++;
        spanLocation += childLength;
        spanYOffset += each.getHeight();
      } else {
        return {
          span: each,
          location,
          spanIndex,
          spanLocation,
          spanYOffset,
        };
      }
    }
    return undefined;
  }

  /*
  Section: Y-Offset
  */

  getHeight(): number {
    return this.height;
  }

  getYOffset(child?: Span): number {
    let yOffset = (this.indexParent != null ? this.indexParent.getYOffset(this) : undefined) || 0;
    if (child) {
      for (const each of this.children) {
        if (each === child) {
          break;
        }
        yOffset += each.getHeight();
      }
    }
    return yOffset;
  }

  getSpanInfoAtYOffset(yOffset: number, spanIndex?: number | null, spanLocation?: number | null, spanYOffset?: number | null): SpanInfo | undefined {
    if (spanIndex == null) { spanIndex = 0; }
    if (spanLocation == null) { spanLocation = 0; }
    if (spanYOffset == null) { spanYOffset = 0; }
    const overshoot = Math.max(0, yOffset - this.height);
    yOffset = Math.min(yOffset, this.height);
    for (const each of this.children) {
      const childHeight = each.getHeight();
      if (yOffset > childHeight) {
        yOffset -= childHeight;
        spanIndex++;
        spanLocation += each.getLength();
        spanYOffset += childHeight;
      } else {
        return {
          span: each,
          yOffset: yOffset + overshoot,
          spanIndex,
          spanLocation,
          spanYOffset,
        };
      }
    }
    return undefined;
  }

  /*
  Section: Spans
  */

  getSpanCount(): number {
    return this.children.length;
  }

  getSpan(index: number): Span {
    return this.children[index];
  }

  getSpanIndex(child?: Span): number {
    let index = (this.indexParent != null ? this.indexParent.getSpanIndex(this) : undefined) || 0;
    if (child) {
      index += this.children.indexOf(child);
    }
    return index;
  }

  iterateSpans(start: number, count: number, operation: (span: Span) => boolean | void): false | undefined {
    for (let i = start, end = start + count, asc = start <= end; asc ? i < end : i > end; asc ? i++ : i--) {
      if (operation(this.children[i]) === false) {
        return false;
      }
    }
    return undefined;
  }

  insertSpans(index: number, spans: Span[]): Span[] {
    for (const each of spans) {
      each.indexParent = this;
      this.length += each.getLength();
      this.height += each.getHeight();
    }
    return this.children = this.children.slice(0, index).concat(spans).concat(this.children.slice(index));
  }

  removeSpans(start: number, removeCount: number): Span[] {
    const end = start + removeCount;
    for (let i = start, end1 = end, asc = start <= end1; asc ? i < end1 : i > end1; asc ? i++ : i--) {
      const each = this.children[i];
      each.indexParent = null;
      this.length -= each.getLength();
      this.height -= each.getHeight();
    }
    return this.children.splice(start, removeCount);
  }

  /*
  Section: Util
  */

  collapse(spans: Span[]): number[] {
    return this.children.map((each) => spans.push(each));
  }
}
