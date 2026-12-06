import { loadOutlineFixture } from './load-outline-fixture';
import { ItemPathQuery } from '../src/item-path-query';
import type { Outline } from '../src/outline';
import type { Item } from '../src/item';
import * as chai from 'chai';
chai.should();

describe('ItemPathQuery', function() {
  let outline: Outline, one: Item, three: Item, six: Item, query: ItemPathQuery;

  beforeEach(function() {
    ({outline, one, three, six} = loadOutlineFixture());
    return query = new ItemPathQuery(outline);
  });

  afterEach(() => outline.destroy());

  it('should not start query when path is set', function() {
    query.itemPath = '//three';
    query.started.should.equal(false);
    return query.results.should.eql([]);
  });

  it('should not start query when path is set', function() {
    query.itemPath = '//three';
    query.start();
    query.started.should.equal(true);
    return query.results.should.eql([three]);
  });

  return it('should allow custom query function', function() {
    query.queryFunction = () => [one, six];
    query.start();
    return query.results.should.eql([one, six]);
  });
});