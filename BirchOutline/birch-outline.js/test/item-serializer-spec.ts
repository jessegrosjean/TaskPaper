// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
const loadOutlineFixture = require('./load-outline-fixture');
const { ItemSerializer } = require('../src/item-serializer');
const { Outline } = require('../src/outline');
const should = require('chai').should();

describe('ItemSerializer', function() {
  let [outline, root, one, two, three, four, five, six] = Array.from([]);

  beforeEach(() => ({outline, root, one, two, three, four, five, six} = loadOutlineFixture()));

  afterEach(() => outline.destroy());

  return it('should normalize line breaks', function() {
    ItemSerializer.replaceParagraphBreaks('\n', '').length.should.equal(0);
    ItemSerializer.replaceParagraphBreaks('\n\n', '').length.should.equal(0);
    ItemSerializer.replaceParagraphBreaks('\r', '').length.should.equal(0);
    return ItemSerializer.replaceParagraphBreaks('\r\n', '').length.should.equal(0);
  });
});