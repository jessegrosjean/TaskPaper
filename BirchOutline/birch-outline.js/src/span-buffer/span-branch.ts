import { SpanLeaf, SpanInfo } from './span-leaf';
import type { Span, SpanIndexParent } from './span';

// A child of a branch node in the span B-tree.
export type SpanNode = SpanBranch | SpanLeaf;

interface SpanRemoveRange {
  spanIndex: number;
  count: number;
}

export class SpanBranch implements SpanIndexParent {
  children: SpanNode[];
  indexParent: SpanIndexParent | null;
  spanCount: number;
  length: number;
  height: number;
  isRoot?: boolean;

  constructor(children: SpanNode[]) {
    this.children = children;
    this.indexParent = null;
    let spanCount = 0;
    let length = 0;
    let height = 0;
    for (const each of this.children) {
      each.indexParent = this;
      spanCount += each.getSpanCount();
      length += each.getLength();
      height += each.getHeight();
    }
    this.spanCount = spanCount;
    this.length = length;
    this.height = height;
  }

  clone(): SpanBranch {
    const children: SpanNode[] = [];
    for (const each of this.children) {
      children.push(each.clone() as SpanNode);
    }
    return new (this.constructor as new (children: SpanNode[]) => this)(children);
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

  getLocation(child?: SpanNode): number {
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
        spanIndex += each.getSpanCount();
        spanLocation += childLength;
        spanYOffset += each.getHeight();
      } else {
        return each.getSpanInfoAtLocation(location, spanIndex, spanLocation, spanYOffset);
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

  getYOffset(child?: SpanNode): number {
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
        spanIndex += each.getSpanCount();
        spanLocation += each.getLength();
        spanYOffset += childHeight;
      } else {
        return each.getSpanInfoAtYOffset(yOffset + overshoot, spanIndex, spanLocation, spanYOffset);
      }
    }
    return undefined;
  }

  /*
  Section: Spans
  */

  getSpanCount(): number {
    return this.spanCount;
  }

  getSpan(index: number): Span | undefined {
    for (const each of this.children) {
      const childSpanCount = each.getSpanCount();
      if (index >= childSpanCount) {
        index -= childSpanCount;
      } else {
        return each.getSpan(index);
      }
    }
    return undefined;
  }

  getSpanIndex(child?: SpanNode): number {
    let index = (this.indexParent != null ? this.indexParent.getSpanIndex(this) : undefined) || 0;
    if (child) {
      for (const each of this.children) {
        if (each === child) {
          break;
        }
        index += each.getSpanCount();
      }
    }
    return index;
  }

  getSpans(start?: number | null, count?: number | null): Span[] {
    if (start == null) { start = 0; }
    if (count == null) { count = this.getSpanCount() - start; }

    const spans: Span[] = [];
    this.iterateSpans(start, count, span => { spans.push(span); });
    return spans;
  }

  iterateSpans(spanIndex: number, count: number, operation: (span: Span) => boolean | void): false | undefined {
    for (const child of this.children) {
      const childSpanCount = child.getSpanCount();
      if (spanIndex < childSpanCount) {
        const used = Math.min(count, childSpanCount - spanIndex);
        if (child.iterateSpans(spanIndex, used, operation) === false) {
          return false;
        }
        if ((count -= used) === 0) {
          break;
        }
        spanIndex = 0;
      } else {
        spanIndex -= childSpanCount;
      }
    }
    return undefined;
  }

  insertSpans(spanIndex: number, spans: Span[]): void {
    this.spanCount += spans.length;

    for (const each of spans) {
      this.length += each.getLength();
      this.height += each.getHeight();
    }

    for (let i = 0; i < this.children.length; i++) {
      const child = this.children[i];
      const childSpanCount = child.getSpanCount();
      if (spanIndex <= childSpanCount) {
        child.insertSpans(spanIndex, spans);
        if (child instanceof SpanLeaf && (child.children.length > 50)) {
          while (child.children.length > 50) {
            const spilled = child.children.splice(child.children.length - 25, 25);
            const newleaf = new SpanLeaf(spilled);
            child.length -= newleaf.length;
            child.height -= newleaf.height;
            this.children.splice(i + 1, 0, newleaf);
            newleaf.indexParent = this;
          }
          this.maybeSpill();
        }
        break;
      }
      spanIndex -= childSpanCount;
    }
  }

  removeSpans(spanIndex: number, removeCount: number): void {
    let child: SpanNode | undefined;
    this.spanCount -= removeCount;
    let i = 0;
    while ((child = this.children[i])) {
      const childSpanCount = child.getSpanCount();
      if (spanIndex < childSpanCount) {
        const childDeleteCount = Math.min(removeCount, childSpanCount - spanIndex);
        const childOldLength = child.getLength();
        const childOldHeight = child.getHeight();
        child.removeSpans(spanIndex, childDeleteCount);
        this.length -= (childOldLength - child.getLength());
        this.height -= (childOldHeight - child.getHeight());
        if (childSpanCount === childDeleteCount) {
          this.children.splice(i--, 1);
          child.indexParent = null;
        }
        if ((removeCount -= childDeleteCount) === 0) {
          break;
        }
        spanIndex = 0;
      } else {
        spanIndex -= childSpanCount;
      }
      i++;
    }
    this.maybeCollapse(removeCount);
  }

  mergeSpans(spanIndex: number, count: number): void {
    // Never called? I guess could be called later by attributed string
    // implemention to merge duplicate attribute runs
    // NOTE: the original CoffeeScript had `spanIndex: removeStart count: 0`
    // (a missing comma turned removeStart into a call — a TypeError if this
    // ever ran); written here with the evident intent.
    const prev: Span | null = null;
    let removeStart = spanIndex;
    const removeRanges: SpanRemoveRange[] = [];
    let removeRange: SpanRemoveRange | null = null;
    this.iterateSpans(spanIndex, count, function(each) {
      if (prev != null ? (prev as Span).mergeWithSpan(each) : undefined) {
        if (!removeRange) {
          removeRange = { spanIndex: removeStart, count: 0 };
          removeRanges.push(removeRange);
        }
        removeRange.count++;
      } else {
        removeRange = null;
        removeStart++;
      }
    });
    for (const each of removeRanges) {
      this.removeSpans(each.spanIndex, each.count);
    }
  }

  /*
  Section: Tree Balance
  */

  maybeSpill(): void {
    if (this.children.length <= 10) {
      return;
    }

    // current is genuinely rebound while walking down into the copied root.
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    let current: SpanBranch = this;
    while (current.children.length > 10) {
      const spilled = current.children.splice(current.children.length - 5, 5);
      const sibling = new SpanBranch(spilled);
      if (current.indexParent) {
        current.spanCount -= sibling.spanCount;
        current.length -= sibling.length;
        current.height -= sibling.height;
        const parent = current.indexParent as SpanBranch;
        const index = parent.children.indexOf(current);
        parent.children.splice(index + 1, 0, sibling);
      } else {
        const copy = new SpanBranch(current.children);
        copy.indexParent = current;
        current.children = [copy, sibling];
        current = copy;
      }
      sibling.indexParent = current.indexParent;
    }
    (current.indexParent as SpanBranch).maybeSpill();
  }

  maybeCollapse(removeCount: number): void {
    if ((this.spanCount - removeCount) > 25) {
      return;
    }

    if ((this.children.length > 1) || !(this.children[0] instanceof SpanLeaf)) {
      const spans: Span[] = [];
      this.collapse(spans);
      this.children = [new SpanLeaf(spans)];
      this.children[0].indexParent = this;
    }
  }

  collapse(spans: Span[]): void {
    for (const each of this.children) {
      each.collapse(spans);
    }
  }
}
