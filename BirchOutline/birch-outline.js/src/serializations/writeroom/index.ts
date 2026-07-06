import * as text from '../text';

// WriteRoom documents serialize exactly like plain text: every export simply
// re-exposes the text serialization. The original CoffeeScript also defined
// local serializeItemBody/deserializeItem/deserializeItems functions, but its
// module.exports aliased text.* wholesale, so they were dead code from day
// one — removed during type-tightening.
export const beginSerialization = text.beginSerialization;
export const beginSerializeItem = text.beginSerializeItem;
export const serializeItemBody = text.serializeItemBody;
export const endSerializeItem = text.endSerializeItem;
export const endSerialization = text.endSerialization;
export const emptyEncodeLastItem = text.emptyEncodeLastItem;
export const deserializeItems = text.deserializeItems;
export const itemPathTypes: Record<string, boolean> = {};
