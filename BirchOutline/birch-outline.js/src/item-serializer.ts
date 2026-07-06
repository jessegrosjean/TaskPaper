import type { Item } from './item';
import type { ItemSerialization, SerializationOptions, SerializationContext } from './types';

// The serialization modules participate in import cycles back through this
// module (bml → attributed-string → from-bml → item-serializer, and
// item-references → outline → item-serializer). All cross-cycle references
// are call-time only, so top-level ESM imports are safe.
import * as itemReferencesSerialization from './serializations/item-references';
import * as bmlSerialization from './serializations/bml';
import * as opmlSerialization from './serializations/opml';
import * as taskpaperSerialization from './serializations/taskpaper';
import * as writeroomSerialization from './serializations/writeroom';
import * as pathsSerialization from './serializations/paths';
import * as textSerialization from './serializations/text';

export interface RegisteredSerialization {
  priority: number;
  extensions: string[];
  types: string[];
  serialization: ItemSerialization;
}

// TODO(types): outline — Outline, typed for real once the editor package can
// import it without widening (kept any to match Outline's still-loose calls).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DeserializationOutline = any;

// Public: A class for serializing and deserializing {Item}s.
class ItemSerializer {
  /*
  Section: Format Constants
  */

  // Public: Outline and item ID JSON for the pasteboard.
  static ItemReferencesType = 'application/json+item-ids';

  // Public: BML type constant.
  //
  // - HTML subset for representing outlines in HTML.
  static BMLType = 'text/bml+html';
  static BMLMimeType = ItemSerializer.BMLType;

  // Public: OPML type constant.
  //
  // - See https://en.wikipedia.org/wiki/OPML
  static OPMLType = 'text/opml+xml';
  static OPMLMimeType = ItemSerializer.OPMLType;

  // Public: TaskPaper text type constant.
  //
  // - Encode item structure with tabs.
  // - Encode item `data-*` attributes with `tag(value)` pattern.
  static TaskPaperType = 'text/taskpaper';
  static TaskPaperMimeType = ItemSerializer.TaskPaperType;

  static WriteRoomType = 'text/writeroom';
  static WriteRoomMimeType = ItemSerializer.WriteRoomType;

  // Public: Plain text type constant.
  //
  // - Encode item structure with tabs.
  static TEXTType = 'text/plain';
  static TEXTMimeType = ItemSerializer.TEXTType;

  static UTIToTypeMap: Record<string, string> = {
    'public.plain-text': ItemSerializer.TEXTType,
    'public.utf8-plain-text': ItemSerializer.TEXTType,
    'com.taskpaper.text': ItemSerializer.TaskPaperType,
    'com.writeroom.text': ItemSerializer.WriteRoomType,
    'com.hogbaysoftware.ItemReferencePboardType': ItemSerializer.ItemReferencesType,
    'com.hogbaysoftware.BirchMarkupLanguagePboardType': ItemSerializer.BMLType
  };

  static serializations: RegisteredSerialization[] = [];

  /*
  Section: Paragraph Breaks - https://en.wikipedia.org/wiki/Newline
  */

  // Do not include line separator (u2028), that is reserved for when people
  // want a break in an item, but want text to be part of same item.
  static paragraphBreakRegex = /\r\n?|[\n\f\u2B7F\u2029]/g;

  constructor() {
    throw new Error('This is a static class');
  }

  static registerSerialization(serialization: RegisteredSerialization): void {
    // NOTE: The original defaulted a missing priority to `Number.Infinity`,
    // which doesn't exist (it's `undefined`). Every registration passes a
    // priority, so the branch never mattered; `Infinity` is the evident
    // intent.
    if (serialization.priority == null) { serialization.priority = Infinity; }
    this.serializations.push(serialization);
    this.serializations.sort((a, b) => a.priority - b.priority);
  }

  static getSerializationsForType(type: string): ItemSerialization[] {
    if (this.UTIToTypeMap[type]) {
      type = this.UTIToTypeMap[type];
    }
    let results = this.serializations.filter((each) => each.types.includes(type)).map((each) => each.serialization);
    if (results.length === 0) {
      // Fall back to plain text serializer if nothing else is found
      results = this.getSerializationsForType(ItemSerializer.TEXTType);
    }
    return results;
  }

  static getSerializationsForExtension(extension?: string | null): ItemSerialization[] {
    if (extension == null) { extension = ''; }
    extension = extension.toLowerCase();
    let results = this.serializations.filter((each) => each.extensions.includes(extension!)).map((each) => each.serialization);
    if (results.length === 0) {
      // Fall back to plain text serializer if nothing else is found
      results = this.getSerializationsForType(ItemSerializer.TEXTType);
    }
    return results;
  }

  /*
  Section: Serialize & Deserialize Items
  */

  // Public: Serialize items into a supported format.
  //
  // - `items` {Item} {Array} to serialize.
  // - `options` (optional) Serialization options.
  //   * `type` (optional) {String} (default: ItemSerializer.BMLType)
  //   * `startOffset` (optional) {Number} (default: 0) Offset into first into to start at.
  //   * `endOffset` (optional) {Number} (default: lastItem.bodyString.length) Offset from end of last item to end at.
  //   * `expandedItems` (optional) {Item} {Array} of expanded items
  static serializeItems(items: Item[], options?: SerializationOptions | string, legacyOptions?: string): string {
    if (options == null) { options = {}; }
    // A type string may be passed in either position (legacy calling
    // convention). Under sloppy mode the string-in-options case silently
    // no-op'd its property writes; ES6 class bodies are strict, so handle
    // it explicitly.
    if (typeof options === 'string') {
      options = {type: options};
    }
    if (typeof legacyOptions === 'string') {
      options = {type: legacyOptions};
    }

    const firstItem = items[0];
    let lastItem = items[items.length - 1];

    if (options.type == null) { options.type = (items[0] != null ? items[0].outline.type : undefined) != null ? (items[0] != null ? items[0].outline.type : undefined) : ItemSerializer.BMLType; }
    if (options.startOffset == null) { options.startOffset = 0; }
    if (options.endOffset == null) { options.endOffset = (lastItem != null ? lastItem.bodyString.length : undefined) != null ? (lastItem != null ? lastItem.bodyString.length : undefined) : 0; }
    if (options.baseDepth == null) { options.baseDepth = Number.MAX_VALUE; }

    const serialization = this.getSerializationsForType(options.type!).filter(each => each.beginSerialization)[0];

    const {
      startOffset
    } = options;
    let {
      endOffset
    } = options;
    let emptyEncodeLastItem = false;
    const context: SerializationContext = {};

    if ((items.length > 1) && (endOffset === 0)) {
      items.pop();
      lastItem = items[items.length - 1];
      endOffset = lastItem.bodyString.length;
      emptyEncodeLastItem = true;
    }

    for (const each of items) {
      if (each.depth < options.baseDepth!) {
        options.baseDepth = each.depth;
      }
    }

    serialization.beginSerialization!(items, options, context);

    if (items.length === 1) {
      serialization.beginSerializeItem!(items[0], options, context);
      serialization.serializeItemBody!(items[0], items[0].bodyAttributedSubstringFromRange(startOffset, endOffset! - startOffset!), options, context);
      serialization.endSerializeItem!(items[0], options, context);
    } else {
      const itemStack: Item[] = [];
      for (const each of items) {
        while (itemStack.length && (itemStack[itemStack.length - 1].depth >= each.depth)) {
          serialization.endSerializeItem!(itemStack.pop(), options, context);
        }

        itemStack.push(each);
        serialization.beginSerializeItem!(each, options, context);
        let itemBody = each.bodyAttributedString;

        if (each === firstItem) {
          itemBody = itemBody.attributedSubstringFromRange(startOffset, itemBody.length - startOffset!);
        } else if (each === lastItem) {
          itemBody = itemBody.attributedSubstringFromRange(0, endOffset);
        }
        serialization.serializeItemBody!(each, itemBody, options, context);
      }

      while (itemStack.length) {
        serialization.endSerializeItem!(itemStack.pop(), options, context);
      }
    }

    if (emptyEncodeLastItem) {
      if (typeof serialization.emptyEncodeLastItem === 'function') {
        serialization.emptyEncodeLastItem(options, context);
      }
    }

    return serialization.endSerialization!(options, context);
  }

  // Public: Deserialize items from a supported format.
  //
  // - `itemsData` {String} to deserialize.
  // - `outline` {Outline} to use when creating deserialized items.
  // - `options` Deserialization options.
  //   * `type` (optional) {String} (default: ItemSerializer.TEXTType)
  //
  // Returns {Array} of {Item}s.
  static deserializeItems(serializedItems: string, outline: DeserializationOutline, options?: SerializationOptions | string): Item[] {
    if (options == null) { options = {}; }
    if (typeof options === 'string') {
      options = {type: options};
    }
    if (options['type'] == null) { options['type'] = outline.type != null ? outline.type : ItemSerializer.BMLType; }
    const serialization = this.getSerializationsForType(options['type']!).filter((each) => each.deserializeItems)[0];
    return serialization.deserializeItems!(this.replaceParagraphBreaks(serializedItems, '\n'), outline, options); // vertical tab, line separator (NOT INCLUDED), paragraph separator
  }

  static replaceParagraphBreaks(text: string, replacement?: string): string {
    if (replacement == null) { replacement = '\n'; }
    return text.replace(this.paragraphBreakRegex, replacement);
  }
}

ItemSerializer.registerSerialization({
  priority: 0,
  extensions: [],
  types: [ItemSerializer.ItemReferencesType],
  serialization: itemReferencesSerialization
});

ItemSerializer.registerSerialization({
  priority: 1,
  extensions: ['bml'],
  types: [ItemSerializer.BMLType],
  serialization: bmlSerialization
});

ItemSerializer.registerSerialization({
  priority: 2,
  extensions: ['opml'],
  types: [ItemSerializer.OPMLType],
  serialization: opmlSerialization
});

ItemSerializer.registerSerialization({
  priority: 3,
  extensions: ['taskpaper'],
  types: [ItemSerializer.TaskPaperType],
  serialization: taskpaperSerialization
});

ItemSerializer.registerSerialization({
  priority: 3,
  extensions: ['writeroom'],
  types: [ItemSerializer.WriteRoomType],
  serialization: writeroomSerialization
});

ItemSerializer.registerSerialization({
  priority: 4,
  extensions: [],
  types: ['public.file-url', 'NSFilenamesPboardType'],
  serialization: pathsSerialization
});

ItemSerializer.registerSerialization({
  priority: 5,
  extensions: [],
  types: [ItemSerializer.TEXTType],
  serialization: textSerialization
});

export { ItemSerializer };
