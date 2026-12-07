import { SpanBranch, SpanNode } from './span-branch';
import { SpanLeaf, SpanInfo } from './span-leaf';
import { Emitter, Disposable } from 'event-kit';
import { assert } from '../util';
import { Span } from './span';
import type { Range } from '../types';

export interface SpanBufferChangeEvent {
  location: number;
  replacedLength: number;
  insertedString: string;
  insertedSpans: Span[];
  removedSpans: Span[];
}

export class SpanBuffer extends SpanBranch {
  emitter: Emitter | null;
  changing: number;
  scheduledChangeEvent: SpanBufferChangeEvent | null;
  scheduledChangeEventFire: number | null;
  destroyed?: boolean;

  constructor(children?: SpanNode[] | null) {
    if (children == null) { children = [new SpanLeaf([])]; }
    super(children);
    this.isRoot = true;
    this.emitter = null;
    this.changing = 0;
    this.scheduledChangeEvent = null;
    this.scheduledChangeEventFire = null;
  }

  clone(): SpanBuffer {
    return super.clone() as SpanBuffer;
  }

  destroy(): void {
    if (!this.destroyed) {
      this.destroyed = true;
      this.emitter?.emit('did-destroy');
    }
  }

  /*
  Section: Events
  */

  _getEmitter(): Emitter {
    let emitter = this.emitter;
    if (!emitter) {
      this.emitter = (emitter = new Emitter());
    }
    return emitter;
  }

  onDidBeginChanges(callback: () => void): Disposable {
    return this._getEmitter().on('did-begin-changes', callback);
  }

  onWillChange(callback: (changeEvent: SpanBufferChangeEvent) => void): Disposable {
    return this._getEmitter().on('will-change', callback);
  }

  onDidChange(callback: (changeEvent: SpanBufferChangeEvent) => void): Disposable {
    return this._getEmitter().on('did-change', callback);
  }

  onDidEndChanges(callback: () => void): Disposable {
    return this._getEmitter().on('did-end-changes', callback);
  }

  onDidDestroy(callback: () => void): Disposable {
    return this._getEmitter().on('did-destroy', callback);
  }

  /*
  Section: Changing
  */

  get isChanging(): boolean {
    return this.changing !== 0;
  }

  groupChanges(changeEvent: SpanBufferChangeEvent | undefined, callback: () => void): void {
    this.beginChanges(changeEvent);
    callback();
    this.endChanges();
  }

  beginChanges(changeEvent?: SpanBufferChangeEvent): void {
    this.changing++;
    if (this.changing === 1) {
      this.emitter?.emit('did-begin-changes');
    }
    if (changeEvent) {
      assert(!this.scheduledChangeEvent, 'Can not have two scheduled change events');
      this.emitter!.emit('will-change', changeEvent);
      this.scheduledChangeEvent = changeEvent;
      this.scheduledChangeEventFire = this.changing;
    }
  }

  endChanges(): void {
    if (this.scheduledChangeEvent && (this.scheduledChangeEventFire === this.changing)) {
      this.emitter!.emit('did-change', this.scheduledChangeEvent);
      this.scheduledChangeEvent = null;
      this.scheduledChangeEventFire = null;
    }
    this.changing--;
    if (this.changing === 0) {
      this.emitter?.emit('did-end-changes');
    }
  }

  /*
  Section: Characters
  */

  substr(location: number, length: number): string {
    return this.getString().substr(location, length);
  }

  deleteRange(location: number, length: number): void {
    if (!length) {
      return;
    }
    this.replaceRange(location, length, '');
  }

  insertString(location: number, string: string): void {
    if (!string) {
      return;
    }
    this.replaceRange(location, 0, string);
  }

  replaceRange(location: number, length: number, string: string): void {
    let changeEvent: SpanBufferChangeEvent | undefined;
    if ((location < 0) || ((location + length) > this.getLength())) {
      throw new Error(`Invalide text range: ${location}-${location + length}`);
    }

    if (this.emitter && !this.scheduledChangeEvent) {
      changeEvent = {
        location,
        replacedLength: length,
        insertedString: string,
        insertedSpans: [],
        removedSpans: [],
      };
    }

    this.beginChanges(changeEvent);
    if (this.getSpanCount() === 0) {
      this.insertSpans(0, [this.createSpan(string)]);
    } else {
      let start = this.getSpanInfoAtLocation(location)!;
      const spanLength = start.span.getLength();

      if (((start.location! + length) <= spanLength) && (length !== spanLength)) {
        start.span.replaceRange(start.location!, length, string);
      } else {
        const slice = this.sliceSpansToRange(location, length);
        if ((start.location === 0) && string.length) {
          start.span.replaceRange(0, start.span.getLength(), string);
          this.removeSpans(slice.spanIndex + 1, slice.count - 1);
        } else {
          this.removeSpans(slice.spanIndex, slice.count);
          if (string) {
            start = this.getSpanInfoAtLocation(location)!;
            start.span.appendString(string);
          }
        }
      }
    }
    this.endChanges();
  }

  getSpansInRange(location: number, length: number, chooseRight?: boolean | null): Span[] {
    if (chooseRight == null) { chooseRight = false; }
    const range = this.getSpanRangeForCharacterRange(location, length, chooseRight);
    return this.getSpans(range.location, range.length);
  }

  getSpanRangeForCharacterRange(location: number, length: number, chooseRight?: boolean | null): Range {
    if (chooseRight == null) { chooseRight = false; }
    if (this.getSpanCount() === 0) {
      return {
        location: 0,
        length: 0,
      };
    }
    const start = this.getSpanInfoAtLocation(location, chooseRight)!;
    const end = this.getSpanInfoAtLocation(location + length, chooseRight)!;
    if ((end.location === 0) && (end.spanIndex !== start.spanIndex)) {
      end.spanIndex--;
    }
    return {
      location: start.spanIndex,
      length: (end.spanIndex - start.spanIndex) + 1,
    };
  }

  getSpanInfoAtCharacterIndex(characterIndex: number): SpanInfo | undefined {
    if (characterIndex < this.getLength()) {
      return this.getSpanInfoAtLocation(characterIndex, true);
    } else {
      throw new Error(`Invalide character index: ${characterIndex}`);
    }
  }

  // The root override repurposes the base method's second parameter as
  // chooseRight (the base's spanIndex accumulator is only used in internal
  // recursion via super). The wider type keeps the override assignable.
  getSpanInfoAtLocation(location: number, chooseRight?: boolean | number | null): SpanInfo | undefined {
    let spanInfo: SpanInfo | undefined;
    if (chooseRight == null) { chooseRight = false; }
    if (location > this.getLength()) {
      throw new Error(`Invalide cursor location: ${location}`);
    }
    if (chooseRight) {
      if (location === this.getLength()) {
        const lastSpanIndex = this.getSpanCount() - 1;
        const lastSpan = this.getSpan(lastSpanIndex);
        if (lastSpan) {
          spanInfo = {
            span: lastSpan,
            location: lastSpan.getLength(),
            spanIndex: lastSpanIndex,
            spanLocation: location - lastSpan.getLength(),
            spanYOffset: lastSpan.getYOffset(),
          };
        }
      } else {
        spanInfo = super.getSpanInfoAtLocation(location + 1);
        spanInfo!.location!--;
      }
    } else {
      spanInfo = super.getSpanInfoAtLocation(location);
    }
    return spanInfo;
  }

  sliceSpanAtLocation(location: number): SpanInfo {
    const start = this.getSpanInfoAtLocation(location)!;
    const startSplit = start.span.split(start.location!);
    if (startSplit) {
      this.insertSpans(start.spanIndex + 1, [startSplit]);
    }
    return start;
  }

  sliceSpansToRange(location: number, length: number): { spanIndex: number; count: number } {
    assert(length > 0);
    const start = this.sliceSpanAtLocation(location);
    if (start.location === start.span.getLength()) {
      start.spanIndex++;
    }
    const end = this.sliceSpanAtLocation(location + length);
    return {
      spanIndex: start.spanIndex,
      count: (end.spanIndex - start.spanIndex) + 1,
    };
  }

  replaceSpansFromLocation(location: number, spans: Span[]): void {
    let totalLength = 0;
    for (const each of spans) {
      totalLength += each.getLength();
    }
    const slice = this.sliceSpansToRange(location, totalLength);
    this.removeSpans(slice.spanIndex, slice.count);
    this.insertSpans(slice.spanIndex, spans);
  }

  /*
  Section: Y-Offset
  */

  getSpansInYOffsetRange(topYOffset: number, bottomYOffset: number): Span[] {
    const range = this.getSpanRangeForYOffsetRange(topYOffset, bottomYOffset);
    return this.getSpans(range.location, range.length);
  }

  getSpanRangeForYOffsetRange(topYOffset: number, bottomYOffset: number): Range {
    if (this.getSpanCount() === 0) {
      return {
        location: 0,
        length: 0,
      };
    }
    const start = this.getSpanInfoAtYOffset(topYOffset)!;
    const end = this.getSpanInfoAtYOffset(bottomYOffset)!;
    if ((end.location === 0) && (end.spanIndex !== start.spanIndex)) {
      end.spanIndex--;
    }
    return {
      location: start.spanIndex,
      length: (end.spanIndex - start.spanIndex) + 1,
    };
  }

  /*
  Section: Spans
  */

  createSpan(text?: string): Span {
    return new Span(text);
  }

  insertSpans(spanIndex: number, spans: Span[]): void {
    let changeEvent: SpanBufferChangeEvent | undefined;
    if ((spanIndex < 0) || (spanIndex > this.getSpanCount())) {
      throw new Error(`Invalide span index: ${spanIndex}`);
    }

    if (!spans.length) {
      return;
    }

    if (this.emitter) {
      if (this.scheduledChangeEvent) {
        // NOTE: preserved no-op from the original — concat's result is
        // discarded, so scheduled events never accumulate inserted spans.
        this.scheduledChangeEvent.insertedSpans.concat(spans);
      } else {
        const insertedString = spans.map((each) => each.getString()).join('');
        changeEvent = {
          location: this.getSpan(spanIndex)?.getLocation() ?? this.getLength(),
          replacedLength: 0,
          insertedString,
          insertedSpans: spans.slice(0),
          removedSpans: [],
        };
      }
    }

    this.beginChanges(changeEvent);
    super.insertSpans(spanIndex, spans);
    this.endChanges();
  }

  removeSpans(spanIndex: number, removeCount: number): void {
    let changeEvent: SpanBufferChangeEvent | undefined;
    if ((spanIndex < 0) || ((spanIndex + removeCount) > this.getSpanCount())) {
      throw new Error(`Invalide span range: ${spanIndex}-${spanIndex + removeCount}`);
    }

    if (!removeCount) {
      return;
    }

    if (this.emitter) {
      if (this.scheduledChangeEvent) {
        // NOTE: preserved no-op from the original — concat's result is
        // discarded, so scheduled events never accumulate removed spans.
        this.scheduledChangeEvent.removedSpans.concat(this.getSpans(spanIndex, removeCount));
      } else {
        let replacedLength = 0;
        const removedSpans: Span[] = [];
        this.iterateSpans(spanIndex, removeCount, function(span) {
          replacedLength += span.getLength();
          removedSpans.push(span);
        });
        changeEvent = {
          location: this.getSpan(spanIndex)!.getLocation(),
          replacedLength,
          insertedString: '',
          insertedSpans: [],
          removedSpans: removedSpans.slice(0),
        };
      }
    }

    this.beginChanges(changeEvent);
    super.removeSpans(spanIndex, removeCount);
    this.endChanges();
  }

  /*
  Section: Debug
  */

  toString(): string {
    const spanStrings: string[] = [];
    this.iterateSpans(0, this.getSpanCount(), span => { spanStrings.push(span.toString()); });
    return `${spanStrings.join('')}`;
  }
}
