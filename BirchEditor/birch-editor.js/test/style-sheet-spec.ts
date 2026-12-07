import { loadOutlineFixture } from './load-outline-fixture';
import { StyleSheet } from '../src/style-sheet';
import type { Item } from 'birch-outline/item';
import * as chai from 'chai';
const should = chai.should();

describe('StyleSheet', function() {
  let styleSheet: StyleSheet, one: Item;

  beforeEach(function() {
    ({one} = loadOutlineFixture());
    return styleSheet = new StyleSheet();
  });

  it('should match rule', function() {
    should.equal(styleSheet.getStyleKeyForElement(one), null);
    styleSheet = new StyleSheet('item { one: test; }');
    styleSheet.getStyleKeyForElement(one)!.should.equal('id-0');
    return styleSheet.getStyleForKey('id-0').should.eql({ one: 'test' });
  });

  it('should match rules and combine declarations', function() {
    styleSheet = new StyleSheet('item { one: test; }\nitem { two: test; }');
    styleSheet.getStyleKeyForElement(one)!.should.equal('id-0,id-1');
    return styleSheet.getStyleForKey('id-0,id-1').should.eql({ one: 'test', two: 'test' });
  });

  it('should match rules and combine declarations based on declaration order', function() {
    styleSheet = new StyleSheet('item { one: test1; }\nitem { one: test2; }');
    styleSheet.getStyleKeyForElement(one)!.should.equal('id-0,id-1');
    return styleSheet.getStyleForKey('id-0,id-1').should.eql({ one: 'test2' });
  });

  it('should match inserted rules and combine declarations based on selector specificity order', function() {
    one.setAttribute('data-test', '');
    styleSheet = new StyleSheet('item[data-test] { one: test1; }\nitem { one: test2; }');
    styleSheet.getStyleKeyForElement(one)!.should.equal('id-1,id-0');
    return styleSheet.getStyleForKey('id-1,id-0').should.eql({ one: 'test1' });
  });

  it('should return null style key when no styles matche element', function() {
    should.equal(styleSheet.getStyleKeyForElement(null), null);
    should.equal(styleSheet.getStyleKeyForElement(''), null);
    return should.equal(styleSheet.getStyleKeyForElement({tagName: 'moose'}), null);
  });

  return describe('Matches Selector', function() {

    it('should match type', () => StyleSheet.matchesSelector('item', one).should.be.true);

    it('should match attribute', function() {
      one.setAttribute('data-test', '');
      return StyleSheet.matchesSelector('item[data-test]', one).should.be.true;
    });

    it('should match attribute and equal value', function() {
      one.setAttribute('data-test', 'boat');
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      StyleSheet.matchesSelector('item[data-test=boat]', one).should.be.true;
      return StyleSheet.matchesSelector('item[data-test=moose]', one).should.be.false;
    });

    it('should match attribute and start value', function() {
      one.setAttribute('data-test', 'boat');
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      StyleSheet.matchesSelector('item[data-test^=bo]', one).should.be.true;
      return StyleSheet.matchesSelector('item[data-test^=at]', one).should.be.false;
    });

    it('should match attribute and contain value', function() {
      one.setAttribute('data-test', 'boat');
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      StyleSheet.matchesSelector('item[data-test*=bo]', one).should.be.true;
      return StyleSheet.matchesSelector('item[data-test*=ba]', one).should.be.false;
    });

    return it('should match attribute and end value', function() {
      one.setAttribute('data-test', 'boat');
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      StyleSheet.matchesSelector('item[data-test$=bo]', one).should.be.false;
      return StyleSheet.matchesSelector('item[data-test$=at]', one).should.be.true;
    });
  });
});