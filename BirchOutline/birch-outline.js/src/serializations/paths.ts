import type { Item } from '../item';
import type { SerializationOptions } from '../types';

// Deserialize-only serialization: turns a pasteboard file-path/file-URL list
// into one item per path.

// TODO(types): outline — Outline, typed in the outline-cluster commit.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const deserializeItems = function(pathList: string, outline: any, options: SerializationOptions): Item[] {
  let filenames = pathList.split('\n');
  if (options.type === 'public.file-url') {
    filenames = filenames.map(each => each.replace('file://', ''));
  }

  const items: Item[] = [];
  for (const each of filenames) {
    const item = outline.createItem();
    item.bodyString = decodeURI(each).trim().replace(/[ ]/g, '\\ ');
    items.push(item);
  }
  return items;
};

export {
  deserializeItems
};
