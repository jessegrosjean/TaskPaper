import { RunBuffer } from './run-buffer';
import type { RunSpan, RunAttributes } from './run-buffer/run-span';
import type { Range } from './types';
import type { DomNode } from './dom';

// BML conversion lives in sibling modules (which import this one — a cycle).
// They export plain functions and never touch AttributedString at module
// evaluation time; the methods below delegate at call time, so the cycle is
// safe under ESM live bindings.
import * as fromBML from './attributed-string-from-bml';
import * as toBML from './attributed-string-to-bml';

// Public: A container holding both characters and associated attributes.
//
// ## Examples
//
// Enumerate attribute ranges:
//
// ```javascript
// var effectiveRange = {};
// var textLength = attributedString.length;
// var index = 0;
// while (index < textLength) {
//   console.log(attributedString.getAttributesAtIndex(index, effectiveRange));
//   index += effectiveRange.length;
// }
//```
export class AttributedString {
  static ObjectReplacementCharacter = '\ufffc';
  static LineSeparatorCharacter = '\u2028';

  // Public: Read-only string
  string: string;
  runBuffer?: RunBuffer;

  /*
  Section: Creating
  */

  // Public: Create a new AttributedString with the given text.
  //
  // - `text` Text content for the AttributedString.
  constructor(text?: string | AttributedString | null) {
    if (text == null) { text = ''; }
    if (text instanceof AttributedString) {
      this.string = text.getString();
      this.runBuffer = text.runBuffer != null ? (text.runBuffer.clone() as RunBuffer) : undefined;
    } else {
      this.string = text;
    }
  }

  get length(): number {
    return this.string.length;
  }

  // Public: Return a clone of this AttributedString. The attributes are
  // shallow copied.
  clone(location?: number | null, length?: number | null): AttributedString {
    if (location == null) { location = 0; }
    if (length == null) { length = -1; }
    if (length === -1) {
      length = this.getLength() - location;
    }
    if (length === 0) {
      return new AttributedString();
    } else {
      const clone = new AttributedString(this.string.substr(location, length));
      if (this.runBuffer) {
        const slice = this.runBuffer.sliceSpansToRange(location, length);
        const insertRuns: RunSpan[] = [];
        this.runBuffer.iterateRuns(slice.spanIndex, slice.count, run => { insertRuns.push(run.clone()); });
        clone._getRunIndex().replaceSpansFromLocation(0, insertRuns);
      }
      return clone;
    }
  }

  getString(): string {
    return this.string.toString();
  }

  getLength(): number {
    return this.string.length;
  }

  substring(start?: number, end?: number): string {
    return this.string.substring(start!, end);
  }

  substr(start: number, length?: number): string {
    return this.string.substr(start, length);
  }

  charAt(position: number): string {
    return this.string.charAt(position);
  }

  charCodeAt(position: number): number {
    return this.string.charCodeAt(position);
  }

  // Public: Delete characters and attributes in range.
  //
  // - `location` Range start character index.
  // - `length` Range length.
  deleteRange(location: number, length: number): void {
    if (!length) {
      return;
    }
    this.replaceRange(location, length, '');
  }

  // Public: Insert text into the string.
  //
  // - `location` Location to insert at.
  // - `text` text to insert.
  insertText(location: number, text: string | AttributedString): void {
    if (!text.length) {
      return;
    }
    this.replaceRange(location, 0, text);
  }

  // Public: Append text to the end of the string.
  //
  // - `text` text to insert.
  appendText(text: string | AttributedString): void {
    this.insertText(this.string.length, text);
  }

  // Public: Replace existing text range with new text.
  //
  // - `location` Replace range start character index.
  // - `length` Replace range length.
  // - `text` text to insert.
  replaceRange(location: number, length: number, text: string | AttributedString): void {
    let insertString: string;
    let textRunBuffer: RunBuffer | undefined;
    if (length === -1) {
      length = this.getLength() - location;
    }

    if (text instanceof AttributedString) {
      insertString = text.string;
      if (this.runBuffer) {
        textRunBuffer = text._getRunIndex();
      } else {
        textRunBuffer = text.runBuffer;
      }
    } else {
      insertString = text;
    }

    this.string = this.string.substr(0, location) + insertString + this.string.substr(location + length);
    if (this.runBuffer != null) {
      this.runBuffer.replaceRange(location, length, insertString);
    }

    if (textRunBuffer && text.length) {
      if (this.runBuffer) {
        this.setAttributesInRange({}, location, text.length);
      }
      const insertRuns: RunSpan[] = [];
      textRunBuffer.iterateRuns(0, textRunBuffer.getRunCount(), run => { insertRuns.push(run.clone()); });
      this._getRunIndex().replaceSpansFromLocation(location, insertRuns);
    }
  }

  /*
  Section: Attributes
  */

  _getRunIndex(): RunBuffer {
    let runBuffer = this.runBuffer;
    if (!runBuffer) {
      this.runBuffer = (runBuffer = new RunBuffer());
      this.runBuffer.insertString(0, this.string.toString());
    }
    return runBuffer;
  }

  getRuns(): RunSpan[] {
    if (this.runBuffer) {
      return this.runBuffer.getRuns();
    } else {
      return [];
    }
  }

  getFirstOccuranceOfAttribute(attribute: string, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): unknown {
    for (const eachRun of this.getRuns()) {
      if (eachRun.attributes[attribute] != null) {
        return this.getAttributeAtIndex(attribute, eachRun.getLocation(), effectiveRange, longestEffectiveRange);
      }
    }
    return null;
  }

  // Public: Returns an {Object} with keys for each attribute at the given
  // character index, and by reference the range over which the
  // attributes apply.
  //
  // - `index` The character index.
  // - `effectiveRange` (optional) {Object} whose `location` and `length`
  //    properties are set to effective range of the attributes.
  // - `longestEffectiveRange` (optional) {Object} whose `location` and `length`
  //    properties are set to longest effective range of the attributes.
  getAttributesAtIndex(index: number, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): RunAttributes {
    if (index >= this.length) {
      throw new Error(`Invalide character index: ${index}`);
    }
    if (this.runBuffer) {
      return this.runBuffer.getAttributesAtIndex(index, effectiveRange, longestEffectiveRange);
    } else {
      if (effectiveRange) {
        effectiveRange.location = 0;
        effectiveRange.length = this.length;
      }
      if (longestEffectiveRange) {
        longestEffectiveRange.location = 0;
        longestEffectiveRange.length = this.length;
      }
      return {};
    }
  }

  // Public: Returns the value for an attribute with a given name of the
  // character at a given character index, and by reference the range over which
  // the attribute applies.
  //
  // - `attribute` Attribute {String} name.
  // - `index` The character index.
  // - `effectiveRange` (optional) {Object} whose `location` and `length`
  //    properties are set to effective range of the attribute.
  // - `longestEffectiveRange` (optional) {Object} whose `location` and `length`
  //    properties are set to longest effective range of the attribute.
  getAttributeAtIndex(attribute: string, index: number, effectiveRange?: Partial<Range> | null, longestEffectiveRange?: Partial<Range> | null): unknown {
    if (index >= this.length) {
      throw new Error(`Invalide character index: ${index}`);
    }
    if (this.runBuffer) {
      return this.runBuffer.getAttributeAtIndex(attribute, index, effectiveRange, longestEffectiveRange);
    } else {
      if (effectiveRange) {
        effectiveRange.location = 0;
        effectiveRange.length = this.length;
      }
      if (longestEffectiveRange) {
        longestEffectiveRange.location = 0;
        longestEffectiveRange.length = this.length;
      }
      return undefined;
    }
  }

  // Sets the attributes for the characters in the given range to the
  // given attributes. Replacing any existing attributes in the range.
  //
  // - `attributes` {Object} with keys and values for each attribute
  // - `index` Start character index.
  // - `length` Range length.
  setAttributesInRange(attributes: RunAttributes, index: number, length: number): void {
    this._getRunIndex().setAttributesInRange(attributes, index, length);
  }

  // Public: Adds an attribute to the characters in the given range.
  //
  // - `attribute` The {String} attribute name.
  // - `value` The attribute value.
  // - `index` Start character index.
  // - `length` Range length.
  addAttributeInRange(attribute: string, value: unknown, index: number, length: number): void {
    this._getRunIndex().addAttributeInRange(attribute, value, index, length);
  }

  // Public: Adds attributes to the characters in the given range.
  //
  // - `attributes` {Object} with keys and values for each attribute
  // - `index` Start index.
  // - `length` Range length.
  addAttributesInRange(attributes: RunAttributes, index: number, length: number): void {
    this._getRunIndex().addAttributesInRange(attributes, index, length);
  }

  // Public: Removes the attribute from the given range.
  //
  // - `attribute` The {String} attribute name
  // - `index` Start character index.
  // - `length` Range length.
  removeAttributeInRange(attribute: string, index: number, length: number): void {
    if (this.runBuffer) {
      this.runBuffer.removeAttributeInRange(attribute, index, length);
    }
  }

  /*
  Section: Extracting a Substring
  */

  // Public: Returns an {AttributedString} object consisting of the characters
  // and attributes within a given range in the receiver.
  //
  // - `location` (optional) Range start character index. Defaults to 0.
  // - `length` (optional) Range length. Defaults to end of string.
  attributedSubstringFromRange(location?: number | null, length?: number | null): AttributedString {
    if (location == null) { location = 0; }
    if (length == null) { length = -1; }
    return this.clone(location, length);
  }

  /*
  Section: Inline BML (delegates to the sibling conversion modules)
  */

  toInlineBMLString(): string {
    return toBML.toInlineBMLString(this);
  }

  toInlineBMLInContainer(container: DomNode): DomNode {
    return toBML.toInlineBMLInContainer(this, container);
  }

  static fromInlineBMLString(inlineBMLString: string): AttributedString | null {
    return fromBML.fromInlineBMLString(inlineBMLString);
  }

  static fromInlineBML(domArray: DomNode[]): AttributedString {
    return fromBML.fromInlineBML(domArray);
  }

  static validateInlineBML(inlineBMLContainer: DomNode): void {
    fromBML.validateInlineBML(inlineBMLContainer);
  }

  static inlineBMLToText(inlineBMLContainer: DomNode | null | undefined): string {
    return fromBML.inlineBMLToText(inlineBMLContainer);
  }

  /*
  Section: Debug
  */

  // Public: Returns debug string for this item.
  toString(): string {
    if (this.runBuffer) {
      return this.runBuffer.toString();
    } else if (this.string) {
      return `(${this.string})`;
    } else {
      return '';
    }
  }
}
