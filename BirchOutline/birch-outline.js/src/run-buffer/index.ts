import { shallowObjectEqual } from '../util';
import { SpanBuffer } from '../span-buffer';
import type { SpanNode } from '../span-buffer/span-branch';
import { RunSpan, RunAttributes } from './run-span';
import type { Range } from '../types';

export class RunBuffer extends SpanBuffer {

  constructor(children?: SpanNode[] | null) {
    super(children);
  }

  getRunCount(): number {
    return this.spanCount;
  }

  getRun(index: number): RunSpan | undefined {
    return this.getSpan(index) as RunSpan | undefined;
  }

  getRunIndex(child: RunSpan): number {
    return this.getSpanIndex(child as unknown as SpanNode);
  }

  getRuns(start?: number | null, count?: number | null): RunSpan[] {
    return this.getSpans(start, count) as RunSpan[];
  }

  iterateRuns(start: number, count: number, operation: (run: RunSpan) => boolean | void): false | undefined {
    return this.iterateSpans(start, count, operation as (span: unknown) => boolean | void);
  }

  insertRuns(start: number, lines: RunSpan[]): void {
    this.insertSpans(start, lines);
  }

  removeRuns(start: number, removeCount: number): void {
    this.removeSpans(start, removeCount);
  }

  sliceRunsToRange(location: number, length: number): { spanIndex: number; count: number } {
    return this.sliceSpansToRange(location, length);
  }

  createRun(text?: string): RunSpan {
    return this.createSpan(text);
  }

  createSpan(text?: string): RunSpan {
    return new RunSpan(text);
  }

  /*
  Reading attributes
  */

  getAttributesAtIndex(characterIndex: number, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): RunAttributes {
    const start = this.getSpanInfoAtCharacterIndex(characterIndex)!;
    const startRun = start.span as RunSpan;
    const result = startRun.attributes;

    if (effectiveRange) {
      effectiveRange.location = start.spanLocation;
      effectiveRange.length = start.span.getLength();
    }

    if (longestEffectiveRange) {
      this._longestEffectiveRange(start.spanIndex, startRun, longestEffectiveRange, run => shallowObjectEqual(run.attributes, result));
    }

    return result;
  }

  getAttributeAtIndex(attribute: string, characterIndex: number, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): unknown {
    const start = this.getSpanInfoAtCharacterIndex(characterIndex)!;
    const startRun = start.span as RunSpan;
    const result = startRun.attributes[attribute];

    if (effectiveRange) {
      effectiveRange.location = start.spanLocation;
      effectiveRange.length = start.span.getLength();
    }

    if (longestEffectiveRange) {
      this._longestEffectiveRange(start.spanIndex, startRun, longestEffectiveRange, run => run.attributes[attribute] === result);
    }

    return result;
  }

  _longestEffectiveRange(runIndex: number, attributeRun: RunSpan, range: Partial<Range>, shouldExtendRunToInclude: (run: RunSpan) => boolean): Partial<Range> {
    let nextRun: RunSpan | undefined;
    let nextIndex = runIndex - 1;
    let currentRun = attributeRun;

    // scan backwards
    while (nextIndex >= 0) {
      nextRun = this.getRun(nextIndex);
      if (shouldExtendRunToInclude(nextRun!)) {
        currentRun = nextRun!;
        nextIndex--;
      } else {
        break;
      }
    }

    range.location = currentRun.getLocation();
    nextIndex = runIndex + 1;
    currentRun = attributeRun;

    // scan forwards
    while (nextIndex < this.getRunCount()) {
      nextRun = this.getRun(nextIndex);
      if (shouldExtendRunToInclude(nextRun!)) {
        currentRun = nextRun!;
        nextIndex++;
      } else {
        break;
      }
    }

    range.length = (currentRun.getLocation() + currentRun.getLength()) - range.location!;
    return range;
  }

  /*
  Changing attributes
  */

  sliceAndIterateRunsByRange(location: number, length: number, operation: (run: RunSpan) => boolean | void): false | undefined {
    const slice = this.sliceRunsToRange(location, length);
    return this.iterateSpans(slice.spanIndex, slice.count, operation as (span: unknown) => boolean | void);
  }

  setAttributesInRange(attributes: RunAttributes | null | undefined, location: number, length: number): false | undefined {
    return this.sliceAndIterateRunsByRange(location, length, run => { run.setAttributes(attributes); });
  }

  addAttributeInRange(attribute: string, value: unknown, location: number, length: number): false | undefined {
    return this.sliceAndIterateRunsByRange(location, length, run => { run.addAttribute(attribute, value); });
  }

  addAttributesInRange(attributes: RunAttributes, location: number, length: number): false | undefined {
    return this.sliceAndIterateRunsByRange(location, length, run => { run.addAttributes(attributes); });
  }

  removeAttributeInRange(attribute: string, location: number, length: number): false | undefined {
    return this.sliceAndIterateRunsByRange(location, length, run => { run.removeAttribute(attribute); });
  }

  /*
  Changing characters and attributes
  */

  insertRunBuffer(_runIndex: number, _index: unknown): void {}
}
