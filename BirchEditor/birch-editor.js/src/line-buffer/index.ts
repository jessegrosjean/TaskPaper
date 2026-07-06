import { SpanBuffer } from 'birch-outline/src/span-buffer';
import type { SpanBufferChangeEvent } from 'birch-outline/src/span-buffer';
import type { Span } from 'birch-outline/src/span-buffer/span';
import { assert } from 'birch-outline/src/util';
import { LineSpan } from './line-span';

class LineBuffer extends SpanBuffer {

  getLineCount(): number {
    return this.spanCount;
  }

  getLine(index: number): LineSpan | undefined {
    return this.getSpan(index) as LineSpan | undefined;
  }

  getLineIndex(child?: LineSpan): number {
    // NOTE: The original forwarded the span to SpanBranch.getSpanIndex, whose
    // parameter is a tree node — a span argument never matched anything and
    // the method answered the total span count. No callers; asking the span
    // for its own index is the evident intent.
    return child ? child.getSpanIndex() : this.getSpanIndex();
  }

  getLines(start?: number | null, count?: number | null): LineSpan[] {
    return this.getSpans(start, count) as LineSpan[];
  }

  iterateLines(start: number, count: number, operation: (line: LineSpan) => boolean | void): void {
    // Every span in a LineBuffer is a LineSpan (see the createSpan override),
    // so widening the callback for the base iterator is safe.
    this.iterateSpans(start, count, operation as (span: Span) => boolean | void);
  }

  insertLines(start: number, lines: LineSpan[]): void {
    this.insertSpans(start, lines);
  }

  removeLines(start: number, removeCount: number): void {
    this.removeSpans(start, removeCount);
  }

  createLine(text?: string): LineSpan {
    return this.createSpan(text);
  }

  createSpan(text?: string): LineSpan {
    return new LineSpan(text);
  }

  replaceRange(location: number, length: number, string: string, lineSpans?: LineSpan[] | null): void {
    let changeEvent: SpanBufferChangeEvent | undefined;
    const end = location + length;
    const bufferLength = this.getLength();

    if ((location < 0) || (end > bufferLength)) {
      throw new Error(`Invalide text range: ${location}-${end}`);
    }

    if (this.emitter && !this.scheduledChangeEvent) {
      let insertedString = string;
      if (end === bufferLength) {
        insertedString += '\n';
      }
      changeEvent = {
        location,
        replacedLength: length,
        insertedString,
        insertedSpans: [],
        removedSpans: []
      };
    }

    const lines = string.split('\n');
    if (lineSpans == null) { lineSpans = lines.map((each) => this.createSpan(each)); }

    this.groupChanges(changeEvent, () => {
      const start = this.getSpanInfoAtLocation(location, true);
      if (!start || (location === bufferLength)) {
        assert(length === 0);
        this.insertSpans(this.getSpanCount(), lineSpans!);
      } else {
        const endInfo = this.getSpanInfoAtLocation(end, true)!;

        // Simple replace in single span
        if ((start.span === endInfo.span) && (lineSpans!.length === 1)) {
          const replaceEnd = start.location! + length;
          let replaceLength = length;
          if (replaceLength && (replaceEnd === start.span.getLength())) {
            replaceLength--; // Correct for trailing \n, never want to replace that range.
          }
          start.span.replaceRange(start.location!, replaceLength, lineSpans![0].getLineContentSuffix(0));

        // Special case. If replaced spans are fully selected just remove them,
        // and insert new.
        } else if ((start.location === 0) && (start.span !== endInfo.span) && (endInfo.location === 0)) {
          endInfo.span.replaceRange(0, endInfo.location!, lineSpans!.pop()!.getLineContentSuffix(0));
          this.removeSpans(start.spanIndex, endInfo.spanIndex - start.spanIndex);
          this.insertLines(start.spanIndex, lineSpans!);

        // Full case. Insert into the first selected span, deleting trailing
        // selected spans. Then insert new.
        } else {
          const endSuffix = (endInfo.span as LineSpan).getLineContentSuffix(endInfo.location!);
          (start.span as LineSpan).replaceRange(start.location!, (start.span as LineSpan).getLineContent().length - start.location!, lineSpans!.shift()!.getLineContentSuffix(0));
          this.removeSpans(start.spanIndex + 1, endInfo.spanIndex - start.spanIndex);
          this.insertLines(start.spanIndex + 1, lineSpans!);
          if (endSuffix.length) {
            const lastSpan = (lineSpans!.pop() ?? start.span) as LineSpan;
            lastSpan.replaceRange(lastSpan.getLineContent().length, 0, endSuffix);
          }
        }
      }
    });
  }
}

export { LineBuffer };
