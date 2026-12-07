import { ItemSerializer } from '../../src/item-serializer';
import { loadOutlineFixture } from '../load-outline-fixture';
import { Outline } from '../../src/outline';
import type { Item } from '../../src/item';
import * as chai from 'chai';
chai.should();

describe('Item References Serialization', function() {
  let outline: Outline, three: Item, five: Item;

  beforeEach(() => ({outline, three, five} = loadOutlineFixture()));

  afterEach(() => outline.destroy());

  return it('should serialize and deserialize items', function() {
    const serializedReferences = ItemSerializer.serializeItems([three, five], {type: ItemSerializer.ItemReferencesType});
    const items = ItemSerializer.deserializeItems(serializedReferences, outline, {type: ItemSerializer.ItemReferencesType});
    delete (items as Item[] & { loadOptions?: unknown }).loadOptions;
    return items.should.eql([three, five]);
  });
});