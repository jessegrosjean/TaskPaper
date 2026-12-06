import { loadOutlineFixture } from './load-outline-fixture';
import { ItemSerializer } from '../src/item-serializer';
import { Outline } from '../src/outline';
import * as chai from 'chai';
chai.should();

describe('ItemSerializer', function() {
  let outline: Outline;

  beforeEach(() => ({outline} = loadOutlineFixture()));

  afterEach(() => outline.destroy());

  return it('should normalize line breaks', function() {
    ItemSerializer.replaceParagraphBreaks('\n', '').length.should.equal(0);
    ItemSerializer.replaceParagraphBreaks('\n\n', '').length.should.equal(0);
    ItemSerializer.replaceParagraphBreaks('\r', '').length.should.equal(0);
    return ItemSerializer.replaceParagraphBreaks('\r\n', '').length.should.equal(0);
  });
});