import { shallowObjectEqual } from '../util';
import { Span } from '../span-buffer/span';

// NOTE: the original file defined a validateAttributes helper here, but all
// its call sites were commented out and it referenced an unimported `_`
// (a ReferenceError if ever invoked). Removed; the commented call sites in
// the methods below remain as documentation of the intent.

export type RunAttributes = Record<string, unknown>;

export class RunSpan extends Span {
  attributes: RunAttributes;

  constructor(text?: string | null, attributes?: RunAttributes | null) {
    //validateAttributes(@attributes)
    if (attributes == null) { attributes = {}; }
    // Moved after super(): ES6 forbids `this` before super, and Span's
    // constructor does not read attributes.
    super(text ?? undefined);
    this.attributes = attributes;
  }

  clone(): this {
    const clone = super.clone();
    clone.attributes = Object.assign({}, this.attributes);
    return clone;
  }

  /*
  tagName: null
  Object.defineProperty @::, 'tagName',
    get: -> 'run'
  */

  setAttributes(attributes?: RunAttributes | null): RunAttributes {
    if (attributes == null) { attributes = {}; }
    return this.attributes = Object.assign({}, attributes);
    //validateAttributes(@attributes)
  }

  addAttribute(attribute: string, value: unknown): unknown {
    return this.attributes[attribute] = value;
    //validateAttributes(@attributes)
  }

  addAttributes(attributes: RunAttributes): void {
    for (const k in attributes) {
      this.attributes[k] = attributes[k];
    }
    //validateAttributes(@attributes)
  }

  removeAttribute(attribute: string): boolean {
    return delete this.attributes[attribute];
  }

  mergeWithSpan(run: RunSpan): boolean {
    if (shallowObjectEqual(this.attributes, run.attributes)) {
      this.insertString(this.getLength(), run.string);
      return true;
    } else {
      return false;
    }
  }

  toString(): string {
    const sortedNames = Object.keys(this.attributes);
    sortedNames.sort();
    const nameValues = sortedNames.map(name => `${name}:${JSON.stringify(this.attributes[name])}`);
    return super.toString(nameValues.join('/'));
  }
}
