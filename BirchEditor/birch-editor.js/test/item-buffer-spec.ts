/* eslint-disable @typescript-eslint/no-unused-expressions --
   chai should-style property assertions (.should.be.ok/.true/.false)
   are expression statements by design. */
import { loadOutlineFixture } from './load-outline-fixture';
import { Outline } from 'birch-outline/src/outline';
import { Mutation } from 'birch-outline/src/mutation';
import type { Item } from 'birch-outline/src/item';
import type { SpanBufferChangeEvent } from 'birch-outline/src/span-buffer';
import type { Disposable } from 'event-kit';
import { ItemBuffer } from '../src/item-buffer';
import chai from 'chai';
const should = chai.should();

describe('ItemBuffer', function() {
  let itemBuffer: ItemBuffer,
    bufferSubscription: Disposable,
    itemBufferDidChangeExpects: (((e: SpanBufferChangeEvent) => void)[]) | null,
    outline: Outline,
    outlineSubscription: Disposable,
    outlineDidChangeExpects: (((mutation: Mutation) => void)[]) | null,
    root: Item, one: Item, two: Item, three: Item, four: Item, five: Item, six: Item;

  beforeEach(function() {
    ({outline, root, one, two, three, four, five, six} = loadOutlineFixture());
    itemBuffer = new ItemBuffer(outline);
    itemBuffer.hoistedItem = outline.root;
    outlineSubscription = outline.onDidChange(function(mutation) {
      if (outlineDidChangeExpects) {
        const exp = outlineDidChangeExpects.shift();
        return exp!(mutation);
      }
    });

    return bufferSubscription = itemBuffer.onDidChange(function(e) {
      if (itemBufferDidChangeExpects) {
        const exp = itemBufferDidChangeExpects.shift();
        return exp!(e);
      }
    });
  });

  afterEach(function() {
    if (outlineDidChangeExpects) {
      outlineDidChangeExpects.length.should.equal(0);
      outlineDidChangeExpects = null;
    }
    outlineSubscription.dispose();
    if (itemBufferDidChangeExpects) {
      itemBufferDidChangeExpects.length.should.equal(0);
      itemBufferDidChangeExpects = null;
    }
    bufferSubscription.dispose();
    outline.retainCount.should.equal(1);
    outline.destroy();
    outline.retainCount.should.equal(0);
    outline.isRetained().should.equal(false);
    return Outline.outlines.length.should.equal(0);
  });

  it('can be fully emptied', function() {
    one.removeFromParent();
    itemBuffer.getString().should.equal('');
    itemBuffer.getLineCount().should.equal(0);
    itemBuffer.getLength().should.equal(0);
    return should.equal(outline.root.firstChild, null);
  });

  it('should map between locations and item offsets', function() {
    itemBuffer.getLocationForItemOffset(one, 0).should.equal(0);
    itemBuffer.getLocationForItemOffset(six, 1).should.equal(25);
    itemBuffer.getLocationForItemOffset(six, 4).should.equal(28);

    itemBuffer.getItemOffsetForLocation(0).should.eql({
      item: one,
      offset: 0
    });

    itemBuffer.getItemOffsetForLocation(28).should.eql({
      item: six,
      offset: 4
    });

    itemBuffer.setExpandedState([two, five], false);

    itemBuffer.getItemOffsetForLocation(8).should.eql({
      item: five,
      offset: 0
    });

    return itemBuffer.getItemOffsetForLocation(13).should.eql({
      item: six,
      offset: 4
    });
  });

  describe('Hoisted Item', function() {

    it('should hoist root by default', function() {
      itemBuffer.hoistedItem.should.equal(root);
      return itemBuffer.isDisplayed(root).should.be.false;
    });

    it('should make children of hoisted item visible', function() {
      itemBuffer.hoistedItem = two;
      itemBuffer.isDisplayed(itemBuffer.hoistedItem).should.be.false;
      itemBuffer.isDisplayed(three).should.be.true;
      itemBuffer.isDisplayed(four).should.be.true;
      return itemBuffer.getString().should.equal('three\nfour\n');
    });

    it('should hoist item with no children', function() {
      itemBuffer.hoistedItem = three;
      return itemBuffer.getString().should.equal('');
    });

    it('should hoist item with no children and insert children when text inserted into buffer', function() {
      itemBuffer.hoistedItem = three;
      itemBuffer.getString().should.equal('');
      itemBuffer.beginUpdatingOutline();
      itemBuffer.replaceRange(0, 0, 'Hello!');
      itemBuffer.endUpdatingOutline();
      itemBuffer.getString().should.equal('Hello!\n');
      return three.firstChild!.bodyString.should.equal('Hello!');
    });

    it('should not update item index when items are added outide hoisted item', function() {
      itemBuffer.hoistedItem = two;
      outline.root.appendChildren(outline.createItem('not me!'));
      return itemBuffer.getString().should.equal('three\nfour\n');
    });

    return it('should handle deletion of hoisted item', function() {
      itemBuffer.hoistedItem = two;
      two.removeFromParent();
      itemBuffer.hoistedItem.should.equal(root);
      return itemBuffer.getString().should.equal('one\nfive\nsix\n');
    });
  });

  describe('Focus Item', function() {

    it('should focus null by default', () => should.equal(itemBuffer.focusedItem, null));

    it('should set focus item', function() {
      itemBuffer.setExpandedState([one, two], false);
      itemBuffer.isExpanded(two).should.not.be.ok;
      itemBuffer.focusedItem = two;
      itemBuffer.hoistedItem.should.equal(one);
      itemBuffer.focusedItem.should.equal(two);
      itemBuffer.isExpanded(two).should.be.ok;
      itemBuffer.isDisplayed(two).should.be.ok;
      itemBuffer.isDisplayed(three).should.be.ok;
      itemBuffer.isDisplayed(four).should.be.ok;
      itemBuffer.isDisplayed(five).should.not.be.ok;
      itemBuffer.focusedItem = null;
      should.equal(itemBuffer.focusedItem, null);
      itemBuffer.hoistedItem.should.equal(root);
      itemBuffer.isExpanded(two).should.not.be.ok;
      itemBuffer.itemPathFilter.should.equal('');
      itemBuffer.isDisplayed(three).should.not.be.ok;
      return itemBuffer.isDisplayed(four).should.not.be.ok;
    });

    it('should clear focus item when hoisting', function() {
      itemBuffer.focusedItem = one;
      itemBuffer.hoistedItem = root;
      itemBuffer.itemPathFilter.should.equal('');
      return should.equal(itemBuffer.focusedItem, null);
    });

    return it('should handle deletion of focused item', function() {
      itemBuffer.focusedItem = two;
      two.removeFromParent();
      itemBuffer.hoistedItem.should.equal(one);
      should.equal(itemBuffer.focusedItem, null);
      itemBuffer.getString().should.equal('');
      itemBuffer.updateOutline(() => itemBuffer.insertString(0, 'hello'));
      return itemBuffer.getString().should.equal('hello\n');
    });
  });

  describe('Expand & Collapse Items', function() {

    it('items should be expanded by default', function() {
      itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
      return itemBuffer.isExpanded(one).should.be.ok;
    });

    it('should hide children when item is collapsed', function() {
      itemBufferDidChangeExpects = [
        function(e) {
          e.location.should.equal(4);
          e.replacedLength.should.equal(24);
          return e.insertedString.should.equal('');
        }
      ];

      itemBuffer.setExpandedState([one], false);
      itemBuffer.isExpanded(one).should.be.false;
      itemBuffer.isDisplayed(two).should.be.false;
      itemBuffer.isDisplayed(five).should.be.false;
      itemBuffer.getString().should.equal('one\n');
      return itemBuffer.getLength().should.equal(4);
    });

    it('should show children when visible item is expanded', function() {
      itemBuffer.setExpandedState([one], false);

      itemBufferDidChangeExpects = [
        function(e) {
          e.location.should.equal(4);
          e.replacedLength.should.equal(0);
          return e.insertedString.should.equal('two\nthree\nfour\nfive\nsix\n');
        }
      ];

      itemBuffer.setExpandedState([one], true);
      itemBuffer.isExpanded(one).should.be.true;
      itemBuffer.isDisplayed(two).should.be.true;
      itemBuffer.isDisplayed(five).should.be.true;
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
    });

    it('should expand mutliple items at once', function() {
      itemBuffer.setExpandedState([one, two, five], false);
      itemBuffer.setExpandedState([one, two, five], true);
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
    });

    it('should allow insert in trailing folded range', function() {
      itemBuffer.setExpandedState([one], false);
      itemBuffer.beginUpdatingOutline();
      itemBuffer.replaceRange(4, 0, 'hello');
      itemBuffer.getString().should.equal('one\nhello\n');
      itemBuffer.endUpdatingOutline();
      return one.firstChild!.should.equal(two);
    });

    it('should insert into folded, changing to filtered', function() {
      itemBuffer.setExpandedState([two], false);
      two.appendChildren(six);
      itemBuffer.isCollapsed(two).should.be.ok;
      itemBuffer.forceDisplayed(six);
      itemBuffer.isFiltered(two).should.be.ok;
      return itemBuffer.getString().should.equal('one\ntwo\nsix\nfive\n');
    });

    it('should manually hide and show items', function() {
      itemBuffer.forceHidden([one, three, five]);
      itemBuffer.getString().should.equal('two\nfour\nsix\n');
      itemBuffer.forceDisplayed(three);
      itemBuffer.getString().should.equal('two\nthree\nfour\nsix\n');
      itemBuffer.forceHidden([one, two, three, four, five, six]);
      itemBuffer.getString().should.equal('');
      itemBuffer.forceDisplayed(six, true);
      return itemBuffer.getString().should.equal('one\nfive\nsix\n');
    });

    return it('should expand item with filtered children correctly', function() {
      itemBuffer.itemPathFilter = 'four';
      itemBuffer.getString().should.equal('one\ntwo\nfour\n');
      itemBuffer.setExpandedState([one], true);
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
    });
  });

  describe('Filter Items', function() {

    it('should set/get filter', function() {
      itemBuffer.itemPathFilter.should.equal('');
      itemBuffer.itemPathFilter = 'hello world';
      return itemBuffer.itemPathFilter.should.equal('hello world');
    });

    it('should filter itemBuffer to show items (and ancestors) matching filter', function() {
      itemBuffer.itemPathFilter = 'two';
      itemBuffer.isDisplayed(one).should.be.ok;
      itemBuffer.isFiltered(one).should.be.ok;
      itemBuffer.isExpanded(one).should.not.be.ok;
      itemBuffer.isDisplayed(two).should.be.ok;
      itemBuffer.isExpanded(two).should.not.be.ok;
      itemBuffer.isDisplayed(three).should.not.be.ok;
      itemBuffer.isDisplayed(five).should.not.be.ok;
      itemBuffer.itemPathFilter = null;
      itemBuffer.isDisplayed(one).should.be.ok;
      itemBuffer.isDisplayed(two).should.be.ok;
      itemBuffer.isDisplayed(three).should.be.ok;
      return itemBuffer.isDisplayed(five).should.be.ok;
    });

    it('should expand to show filter and restore original expanded after filter', function() {
      itemBuffer.setExpandedState([two], false);
      itemBuffer.itemPathFilter = 'three or five';
      itemBuffer.isDisplayed(one).should.be.ok;
      itemBuffer.isDisplayed(two).should.be.ok;
      itemBuffer.isFiltered(two).should.be.ok;
      itemBuffer.isExpanded(two).should.not.be.ok;
      itemBuffer.isDisplayed(three).should.be.ok;
      itemBuffer.isDisplayed(four).should.not.be.ok;
      itemBuffer.isDisplayed(five).should.be.ok;
      itemBuffer.isCollapsed(five).should.be.ok;
      itemBuffer.isDisplayed(six).should.not.be.ok;
      itemBuffer.itemPathFilter = '';
      itemBuffer.isDisplayed(one).should.be.ok;
      itemBuffer.isDisplayed(two).should.be.ok;
      itemBuffer.isExpanded(two).should.not.be.ok;
      itemBuffer.isDisplayed(three).should.not.be.ok;
      itemBuffer.isDisplayed(four).should.not.be.ok;
      itemBuffer.isDisplayed(five).should.be.ok;
      itemBuffer.isCollapsed(five).should.not.be.ok;
      return itemBuffer.isDisplayed(six).should.be.ok;
    });

    return it('should add new inserted items to filter results', function() {
      itemBuffer.itemPathFilter = 'three';
      itemBuffer.beginUpdatingOutline();
      itemBuffer.replaceRange(11, 0, '\n');
      itemBuffer.endUpdatingOutline();
      itemBuffer.getString().should.equal('one\ntwo\nthr\nee\n');
      itemBuffer.itemPathFilter = '';
      return itemBuffer.getString().should.equal('one\ntwo\nthr\nee\nfour\nfive\nsix\n');
    });
  });

  describe('Outline to Index', function() {

    it('maps items to item spans', () => itemBuffer.toString().should.equal('(one\n/1)(two\n/2)(three\n/3)(four\n/4)(five\n/5)(six\n/6)'));

    it('can change the item that is mapped', function() {
      itemBuffer.hoistedItem = two;
      return itemBuffer.toString().should.equal('(three\n/3)(four\n/4)');
    });

    it('updates index span when item text changes', function() {
      one.bodyString = 'moose';
      one.replaceBodyRange(5, 0, 's');
      one.appendBody('!');
      return itemBuffer.toString().should.equal('(mooses!\n/1)(two\n/2)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    it('adds index spans when item is added to outline', function() {
      let newItem = outline.createItem('new');
      newItem.id = 'a';
      two.appendChildren(newItem);
      itemBuffer.toString().should.equal('(one\n/1)(two\n/2)(three\n/3)(four\n/4)(new\n/a)(five\n/5)(six\n/6)');

      newItem = outline.createItem('new');
      newItem.id = 'b';
      const newItemChild = outline.createItem('new child');
      newItemChild.id = 'bchild';
      newItem.appendChildren(newItemChild);
      five.appendChildren(newItem);
      return itemBuffer.toString().should.equal('(one\n/1)(two\n/2)(three\n/3)(four\n/4)(new\n/a)(five\n/5)(six\n/6)(new\n/b)(new child\n/bchild)');
    });

    return it('removes index spans when item is removed from outline', function() {
      two.removeFromParent();
      itemBuffer.toString().should.equal('(one\n/1)(five\n/5)(six\n/6)');
      six.removeFromParent();
      itemBuffer.toString().should.equal('(one\n/1)(five\n/5)');
      five.removeFromParent();
      itemBuffer.toString().should.equal('(one\n/1)');
      one.removeFromParent();
      return itemBuffer.toString().should.equal('');
    });
  });

  describe('Index to Outline', function() {

    it('update item text when span text changes from start', function() {
      itemBuffer.beginUpdatingOutline();
      itemBuffer.deleteRange(0, 1);
      itemBuffer.endUpdatingOutline();
      return itemBuffer.toString().should.equal('(ne\n/1)(two\n/2)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    it('update item text when span text changes from middle', function() {
      itemBuffer.beginUpdatingOutline();
      itemBuffer.deleteRange(1, 1);
      itemBuffer.endUpdatingOutline();
      return itemBuffer.toString().should.equal('(oe\n/1)(two\n/2)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    it('update item text when span text changes from end', function() {
      itemBuffer.beginUpdatingOutline();
      itemBuffer.deleteRange(2, 1);
      itemBuffer.endUpdatingOutline();
      return itemBuffer.toString().should.equal('(on\n/1)(two\n/2)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    it('adds item when newline is inserted into index', function() {
      itemBuffer.beginUpdatingOutline();
      itemBuffer.insertString(1, 'z\nz');
      itemBuffer.endUpdatingOutline();
      one.nextItem!.id = 'a';
      return itemBuffer.toString().should.equal('(oz\n/1)(zne\n/a)(two\n/2)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    it('adds multiple items when multiple newlines are inserted into index', function() {
      itemBuffer.beginUpdatingOutline();
      itemBuffer.insertString(1, '\nz\nz\n');
      itemBuffer.endUpdatingOutline();
      one.nextItem!.id = 'a';
      one.nextItem!.nextItem!.id = 'b';
      one.nextItem!.nextItem!.nextItem!.id = 'c';
      return itemBuffer.toString().should.equal('(o\n/1)(z\n/a)(z\n/b)(ne\n/c)(two\n/2)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    it('removes item when newline is removed', function() {
      itemBuffer.beginUpdatingOutline();
      itemBuffer.deleteRange(3, 1);
      itemBuffer.endUpdatingOutline();
      return itemBuffer.toString().should.equal('(onetwo\n/1)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    it('removes item when newline is removed, but preserves body attributes', function() {
      itemBuffer.beginUpdatingOutline();
      itemBuffer.deleteRange(13, 1);
      itemBuffer.endUpdatingOutline();
      itemBuffer.toString().should.equal('(one\n/1)(two\n/2)(threefour\n/3)(five\n/5)(six\n/6)');
      return three.toString().should.equal('(3) (three)(fo)(u/b:{})(r)');
    });

    it('remove item in outline when span is removed', function() {
      itemBuffer.beginUpdatingOutline();
      itemBuffer.removeSpans(0, 1);
      itemBuffer.endUpdatingOutline();
      return itemBuffer.toString().should.equal('(two\n/2)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    it('add item in outline when span is added', function() {
      itemBuffer.beginUpdatingOutline();
      const span = itemBuffer.createSpan('new');
      itemBuffer.insertSpans(2, [span]);
      itemBuffer.endUpdatingOutline();
      span.item.id = 'NEWID';
      // (The original passed toString(false); the argument was never
      // declared and was silently ignored.)
      return itemBuffer.toString().should.equal('(one\n/1)(two\n/2)(new\n/NEWID)(three\n/3)(four\n/4)(five\n/5)(six\n/6)');
    });

    describe('Generate Index Mutations', () => it('should generate mutation for item body text change', function() {
      itemBufferDidChangeExpects = [
        function(e) {
          e.location.should.equal(0);
          e.replacedLength.should.equal(3);
          return e.insertedString.should.equal('hello');
        },
        function(e) {
          e.location.should.equal(21);
          e.replacedLength.should.equal(4);
          return e.insertedString.should.equal('moose');
        }
      ];
      one.bodyString = 'hello';
      return five.bodyString = 'moose';
    }));

    return describe('Generate Outline Mutations', function() {

      it('should generate mutation for simple text insert', function() {
        outlineDidChangeExpects = [
          function(mutation) {
            mutation.type.should.equal(Mutation.BODY_CHANGED);
            mutation.replacedText!.getString().should.equal('');
            mutation.insertedTextLocation!.should.equal(0);
            return mutation.insertedTextLength!.should.equal(5);
          }
        ];
        itemBuffer.beginUpdatingOutline();
        itemBuffer.insertString(0, 'hello');
        itemBuffer.endUpdatingOutline();
        one.bodyString.should.equal('helloone');
        return one.depth.should.equal(1);
      });

      it('should generate mutation for simple text delete', function() {
        outlineDidChangeExpects = [
          function(mutation) {
            mutation.type.should.equal(Mutation.BODY_CHANGED);
            mutation.replacedText!.getString().should.equal('o');
            mutation.insertedTextLocation!.should.equal(0);
            return mutation.insertedTextLength!.should.equal(0);
          }
        ];
        itemBuffer.beginUpdatingOutline();
        itemBuffer.deleteRange(0, 1);
        itemBuffer.endUpdatingOutline();
        one.bodyString.should.equal('ne');
        return one.depth.should.equal(1);
      });

      return it('should generate mutation for simple text replace', function() {
        outlineDidChangeExpects = [
          function(mutation) {
            mutation.type.should.equal(Mutation.BODY_CHANGED);
            mutation.replacedText!.getString().should.equal('o');
            mutation.insertedTextLocation!.should.equal(0);
            return mutation.insertedTextLength!.should.equal(1);
          }
        ];
        itemBuffer.beginUpdatingOutline();
        itemBuffer.replaceRange(0, 1, 'b');
        itemBuffer.endUpdatingOutline();
        one.bodyString.should.equal('bne');
        return one.depth.should.equal(1);
      });
    });
  });

  return describe('Performance', function() {

    it('should load 10,000 items', function() {
      const lines: string[] = [];
      for (let i = 0; i <= 10000; i++) {
        lines.push('hello world');
      }
      const linesString = lines.join('\n');

      if (typeof console.profile === 'function') {
        console.profile('Insert Many Lines');
      }
      console.time('Insert Many Lines');
      itemBuffer.updateOutline(() => itemBuffer.replaceRange(0, 0, linesString));
      console.timeEnd('Insert Many Lines');
      if (typeof console.profileEnd === 'function') {
        console.profileEnd();
      }

      if (typeof console.profile === 'function') {
        console.profile('To Attributed String');
      }
      console.time('To Attributed String');
      itemBuffer.getAttributedString(0, itemBuffer.getSpanCount());
      console.timeEnd('To Attributed String');
      return (typeof console.profileEnd === 'function' ? console.profileEnd() : undefined);
    });

    return it('should collapse 10,000 items', function() {
      const items: Item[] = [];
      for (let i = 0; i <= 20000; i++) {
        const parent = outline.createItem('parent');
        parent.appendChildren(outline.createItem('child'));
        items.push(parent);
      }
      root.appendChildren(items);

      if (typeof console.profile === 'function') {
        console.profile('Collapse Many Items');
      }
      console.time('Collapse Many Items');
      itemBuffer.setExpandedState(root.descendants, false);
      console.timeEnd('Collapse Many Items');
      return (typeof console.profileEnd === 'function' ? console.profileEnd() : undefined);
    });
  });
});