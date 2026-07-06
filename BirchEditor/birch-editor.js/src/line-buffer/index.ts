// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS104: Avoid inline assignments
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
import { SpanBuffer } from 'birch-outline/src/span-buffer';
import * as util from 'birch-outline/src/util';
import { LineSpan } from './line-span';
const {
  assert
} = util;

class LineBuffer extends SpanBuffer {

  constructor(children) {
    super(children);
  }

  getLineCount() {
    return this.spanCount;
  }

  getLine(index) {
    return this.getSpan(index);
  }

  getLineIndex(child) {
    return this.getSpanIndex(child);
  }

  getLines(start, count) {
    return this.getSpans(start, count);
  }

  iterateLines(start, count, operation) {
    return this.iterateSpans(start, count, operation);
  }

  insertLines(start, lines) {
    return this.insertSpans(start, lines);
  }

  removeLines(start, removeCount) {
    return this.removeSpans(start, removeCount);
  }

  createLine(text) {
    return this.createSpan(text);
  }

  createSpan(text) {
    return new LineSpan(text);
  }

  replaceRange(location, length, string, lineSpans) {
    let changeEvent;
    let end = location + length;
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
    if (lineSpans == null) { lineSpans = (Array.from(lines).map((each) => this.createSpan(each))); }

    return this.groupChanges(changeEvent, () => {
      const start = this.getSpanInfoAtLocation(location, true);
      if (!start || (location === bufferLength)) {
        assert(length === 0);
        return this.insertSpans(this.getSpanCount(), lineSpans);
      } else {
        end = this.getSpanInfoAtLocation(end, true);

        // Simple replace in single span
        if ((start.span === end.span) && (lineSpans.length === 1)) {
          end = start.location + length;
          if (length && (end === start.span.getLength())) {
            length--; // Correct for trailing \n, never want to replace that range.
          }
          return start.span.replaceRange(start.location, length, lineSpans[0].getLineContentSuffix(0));

        // Special case. If replaced spans are fully selected just remove them,
        // and insert new.
        } else if ((start.location === 0) && (start.span !== end.span) && (end.location === 0)) {
          end.span.replaceRange(0, end.location, lineSpans.pop().getLineContentSuffix(0));
          this.removeSpans(start.spanIndex, end.spanIndex - start.spanIndex);
          return this.insertLines(start.spanIndex, lineSpans);

        // Full case. Insert into the first selected span, deleting trailing
        // selected spans. Then insert new.
        } else {
          const endSuffix = end.span.getLineContentSuffix(end.location);
          start.span.replaceRange(start.location, start.span.getLineContent().length - start.location, lineSpans.shift().getLineContentSuffix(0));
          this.removeSpans(start.spanIndex + 1, end.spanIndex - start.spanIndex);
          this.insertLines(start.spanIndex + 1, lineSpans);
          if (endSuffix.length) {
            let left;
            const lastSpan = (left = lineSpans.pop()) != null ? left : start.span;
            return lastSpan.replaceRange(lastSpan.getLineContent().length, 0, endSuffix);
          }
        }
      }
    });
  }
}

export { LineBuffer };