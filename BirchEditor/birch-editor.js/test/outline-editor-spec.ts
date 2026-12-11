/* eslint-disable @typescript-eslint/no-unused-expressions --
   dozens of chai property assertions (.should.be.true / .to.be.ok). */
import { loadOutlineFixture } from './load-outline-fixture';
import { OutlineEditor } from '../src/outline-editor';
import { OutlineEditorNative } from '../src/outline-editor-native';
import { ItemBuffer } from '../src/item-buffer';
import type { ItemSpan } from '../src/item-buffer/item-span';
import { StyleSheet } from '../src/style-sheet';
import { Outline } from 'birch-outline/outline';
import type { Item } from 'birch-outline/item';
import Birch from '../src/birch';
import * as simple from 'simple-mock';
import type { MockedFunction } from 'simple-mock';

// simple.mock replaces the method on the instance; these casts recover the
// mock's inspection surface at the call sites.
const asMock = (fn: unknown): MockedFunction => fn as MockedFunction;

const lessRules = `\
editor {
  color: red;
  background-color: green;
  font-style: normal;
  font-weight: normal;
  font-family: Jesse;
  font-size: 20;
  line-height-multiple: 1.1;
}
item {
  handle-color: blue;
}
item[data-done] > run {
  color: grey;
  text-strikethrough: NSUnderlineStyleSingle;
}
run[A] {
  text-underline: NSUnderlineStyleSingle;
}\
`;

describe('OutlineEditor', function() {
  let outline: Outline, root: Item, one: Item, two: Item, three: Item, four: Item, five: Item, six: Item;
  let styleSheet: StyleSheet, editor: OutlineEditor, nativeEditor: OutlineEditorNative, itemBuffer: ItemBuffer;

  beforeEach(function() {
    ({outline, root, one, two, three, four, five, six} = loadOutlineFixture());
    styleSheet = new StyleSheet(lessRules);
    editor = new OutlineEditor(outline, styleSheet);
    ({
      nativeEditor
    } = editor);
    OutlineEditor.addOutlineEditor(editor);
    return itemBuffer = editor.itemBuffer;
  });

  afterEach(function() {
    outline.retainCount.should.equal(1);
    editor.nativeEditor.text.should.equal(itemBuffer.getString());
    editor.destroy();
    outline.destroy();
    outline.retainCount.should.equal(0);
    outline.isRetained().should.equal(false);
    Outline.outlines.length.should.equal(0);
    OutlineEditor.outlineEditors.length.should.equal(0);
    return simple.restore();
  });

  describe('View', function() {

    describe('Focus Items', () => it('should validate selection index when focus items', function() {
      editor.moveSelectionToItems(six);
      editor.focusedItem = three;
      return itemBuffer.getString().should.equal('three\n');
    }));

    describe('Expand & Collapse Items', function() {

      it('items should be expanded by default', function() {
        itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
        return editor.isExpanded(one).should.be.true;
      });

      it('should hide children when item is collapsed', function() {
        editor.setCollapsed(one);
        editor.isExpanded(one).should.be.false;
        editor.isDisplayed(two).should.be.false;
        editor.isDisplayed(five).should.be.false;
        return itemBuffer.getString().should.equal('one\n');
      });

      it('should show children when visible item is expanded', function() {
        editor.setCollapsed(one);
        editor.setExpanded(one);
        editor.isExpanded(one).should.be.true;
        editor.isDisplayed(two).should.be.true;
        editor.isDisplayed(five).should.be.true;
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
      });

      it('should expand mutliple items at once', function() {
        editor.setCollapsed([one, two, five]);
        editor.setExpanded([one, two, five]);
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
      });

      it('should expand selected items ', function() {
        editor.setCollapsed([two, five]);
        editor.moveSelectionToItems(two, 1, five, 2);
        itemBuffer.getString().should.equal('one\ntwo\nfive\n');
        editor.setExpanded();
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
      });

      return describe('Expansion Levels', function() {

        beforeEach(() => three.appendChildren(four));

        it('should get expansion level', function() {
          editor.getExpansionLevel().should.equal(4);
          editor.setCollapsed(three);
          editor.getExpansionLevel().should.equal(3);
          editor.setCollapsed(two);
          editor.getExpansionLevel().should.equal(3);
          editor.setCollapsed(five);
          editor.getExpansionLevel().should.equal(2);
          editor.setCollapsed(one);
          return editor.getExpansionLevel().should.equal(1);
        });

        it('should set expansion level', function() {
          editor.setExpansionLevel(1);
          itemBuffer.getString().should.equal('one\n');
          editor.setExpansionLevel(2);
          itemBuffer.getString().should.equal('one\ntwo\nfive\n');
          editor.setExpansionLevel(3);
          itemBuffer.getString().should.equal('one\ntwo\nthree\nfive\nsix\n');
          editor.setExpansionLevel(4);
          return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
        });

        return it('should decreaseExpansionLevel expansion level', function() {
          editor.decreaseExpansionLevel();
          return itemBuffer.getString().should.equal('one\ntwo\nthree\nfive\nsix\n');
        });
      });
    });

    describe('Fold Commands', function() {
      const all = 'one\ntwo\nthree\nfour\nfive\nsix\n';
      const caret = () => {
        const { startItem, startOffset, endItem, endOffset } = editor.selection;
        startItem!.should.equal(endItem);
        startOffset!.should.equal(endOffset);
        return `${startItem!.bodyString}:${startOffset}`;
      };
      const run = (command: string, detail?: unknown) => editor.performCommand(`outline-editor:${command}`, detail);

      beforeEach(() => editor.moveSelectionToItems(three, 2));

      it('collapse on a leaf collapses its parent and expand restores the caret', function() {
        run('collapse');
        itemBuffer.getString().should.equal('one\ntwo\nfive\nsix\n');
        caret().should.equal('two:3');
        run('expand');
        itemBuffer.getString().should.equal(all);
        caret().should.equal('three:2');
      });

      it('collapse climbs one level per press and expand steps back down', function() {
        run('collapse');
        run('collapse');
        run('collapse'); // one's parent is the hoisted root: no-op
        itemBuffer.getString().should.equal('one\n');
        caret().should.equal('one:3');
        run('expand');
        itemBuffer.getString().should.equal('one\ntwo\nfive\nsix\n');
        caret().should.equal('two:3');
        run('expand');
        itemBuffer.getString().should.equal(all);
        caret().should.equal('three:2');
      });

      it('expand all restores the deepest caret', function() {
        run('collapse');
        run('collapse');
        run('expand-all');
        itemBuffer.getString().should.equal(all);
        caret().should.equal('three:2');
      });

      it('collapse all then expand all restores the caret', function() {
        run('collapse-all');
        itemBuffer.getString().should.equal('one\n');
        caret().should.equal('one:3');
        run('expand-all');
        itemBuffer.getString().should.equal(all);
        caret().should.equal('three:2');
      });

      it('collapse completely climbs and expand completely restores', function() {
        run('collapse-completely');
        itemBuffer.getString().should.equal('one\ntwo\nfive\nsix\n');
        run('collapse-completely');
        itemBuffer.getString().should.equal('one\n');
        run('expand-completely');
        itemBuffer.getString().should.equal(all);
        caret().should.equal('three:2');
      });

      it('fold toggles back to the caret', function() {
        run('fold');
        itemBuffer.getString().should.equal('one\ntwo\nfive\nsix\n');
        caret().should.equal('two:3');
        run('fold');
        itemBuffer.getString().should.equal(all);
        caret().should.equal('three:2');
      });

      it('expansion levels restore the caret', function() {
        run('decrease-expansion-level');
        itemBuffer.getString().should.equal('one\ntwo\nfive\n');
        caret().should.equal('two:3');
        run('increase-expansion-level');
        itemBuffer.getString().should.equal(all);
        caret().should.equal('three:2');
      });

      it('a selection change ends the run', function() {
        run('collapse');
        editor.moveSelectionToItems(two, 0);
        run('expand');
        itemBuffer.getString().should.equal(all);
        caret().should.equal('two:0');
      });

      it('an edit ends the run', function() {
        run('collapse');
        six.bodyString = 'sixx';
        run('expand');
        caret().should.equal('two:3');
      });

      it('a disclosure click ends the run', function() {
        run('collapse');
        run('fold', { item: five, allowFoldAncestor: false });
        itemBuffer.getString().should.equal('one\ntwo\nfive\n');
        run('expand');
        itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\n');
        caret().should.equal('two:3');
      });

      it('collapse of given items does not climb', function() {
        editor.collapse([three]).should.be.false;
        itemBuffer.getString().should.equal(all);
        caret().should.equal('three:2');
      });
    });

    describe('Style Calculations', function() {

      it('should calculate editor style', () => editor.getComputedStyle().should.eql({ 'background-color': [ 0, 128, 0, 1 ], color: [ 255, 0, 0, 1 ], 'font-family': ['Jesse'], 'font-size': 20, 'font-style': 'normal', 'font-weight': 'normal', 'line-height-multiple': 1.1 }));

      it('should calculate item style', function() {
        const keyPath = editor.getComputedStyleKeyPathForItem(one);
        keyPath!.should.equal('id-0>id-1');
        return editor.styleSheet.getComputedStyleForKeyPath(keyPath!).should.eql({ 'handle-color': [ 0, 0, 255, 1 ], color: [ 255, 0, 0, 1 ], 'font-family': ['Jesse'], 'font-size': 20, 'font-style': 'normal', 'font-weight': 'normal', 'line-height-multiple': 1.1 });
      });

      return it('should calculate run style', function() {
        one.addBodyAttributeInRange('a', 'www.apple.com', 0, 1);
        editor.getComputedStyleKeyPathForItem(one);
        const keyPath = editor.getComputedStyleKeyPathForItemRun(one, one.bodyAttributedString.getRuns()[1]);
        keyPath!.should.equal('id-0>id-1>*');
        return editor.styleSheet.getComputedStyleForKeyPath(keyPath!).should.eql({ color: [ 255, 0, 0, 1 ], 'font-family': ['Jesse'], 'font-size': 20, 'font-style': 'normal', 'font-weight': 'normal', 'line-height-multiple': 1.1 });
      });
    });

    describe('Filter Highlights', function() {
      let taskPaperOutline: Outline, taskPaperEditor: OutlineEditor, milk: Item, bob: Item;

      beforeEach(function() {
        taskPaperOutline = Outline.createTaskPaperOutline('- buy milk and more milk @today\n- call bob @done(2026-10-01)');
        taskPaperEditor = new OutlineEditor(taskPaperOutline, styleSheet);
        [milk, bob] = taskPaperOutline.root.children;
      });

      afterEach(function() {
        taskPaperEditor.destroy();
        taskPaperOutline.destroy();
      });

      // [location, length] of each run of adjacent filter-match runs.
      const filterMatchRanges = (item: Item): [number, number][] => {
        const ranges: [number, number][] = [];
        let location = 0;
        for (const run of taskPaperEditor.getStyledRunsForItem(item)) {
          if (run.attributes['filter-match'] != null) {
            const last = ranges[ranges.length - 1];
            if (last && (last[0] + last[1] === location)) {
              last[1] += run.getLength();
            } else {
              ranges.push([location, run.getLength()]);
            }
          }
          location += run.getLength();
        }
        return ranges;
      };

      it('should not highlight without a filter', () => filterMatchRanges(milk).should.eql([]));

      it('should highlight matched text', function() {
        taskPaperEditor.itemPathFilter = 'milk';
        filterMatchRanges(milk).should.eql([[6, 4], [20, 4]]);
        filterMatchRanges(bob).should.eql([]);
      });

      it('should highlight matched tags', function() {
        taskPaperEditor.itemPathFilter = '@done';
        filterMatchRanges(bob).should.eql([[11, 17]]);
        filterMatchRanges(milk).should.eql([]);
      });

      it('should merge overlapping text and tag matches', function() {
        taskPaperEditor.itemPathFilter = 'bob or 2026 or @done';
        filterMatchRanges(bob).should.eql([[7, 3], [11, 17]]);
        taskPaperEditor.getStyledRunsForItem(bob).map(each => each.getString()).join('').should.equal(bob.bodyString);
      });

      it('should follow body edits', function() {
        taskPaperEditor.itemPathFilter = 'milk';
        milk.replaceBodyRange(2, 0, 'xx ');
        filterMatchRanges(milk).should.eql([[9, 4], [23, 4]]);
      });

      it('should not modify the item body', function() {
        taskPaperEditor.itemPathFilter = 'milk';
        filterMatchRanges(milk);
        milk.bodyHighlightedAttributedString.getRuns().some(each => each.attributes['filter-match'] != null).should.equal(false);
      });
    });

    return describe('Guides and Gaps', function() {

      it('should calculate guide ranges', () => editor.getGuideRangesForVisibleRange(0, editor.textLength).should.eql([0, 28, 4, 15, 19, 9]));

      it('should have no gap locations when there are no gaps', () => editor.getGapLocationsForVisibleRange(0, editor.textLength).should.eql([]));

      it('should have gap location when there is visible ancestor for items in gaps', function() {
        two.appendChildren([five]);
        editor.forceHidden(four);
        return editor.getGapLocationsForVisibleRange(0, editor.textLength).should.eql([8, 0]);
      });

      it('should not select gap unless visible ancestor is selected', function() {
        two.appendChildren([five]);
        editor.forceHidden(four);
        editor.moveSelectionToItems(three, 0, five, 0);
        return editor.getGapLocationsForVisibleRange(0, editor.textLength).should.eql([8, 0]);
      });

      return it('should show gap for last collapsed item', function() {
        editor.setCollapsed(one);
        editor.moveSelectionToRange(0, 4);
        return editor.getGapLocationsForVisibleRange(0, editor.textLength).should.eql([0, 1]);
      });
    });
  });

  describe('Insert', function() {

    it('should insert new empty item if existing is selected at end', function() {
      editor.moveSelectionToItems(two, 3);
      editor.insertNewline();
      const inserted = two.nextItem;
      inserted!.bodyString.should.equal('');
      inserted!.depth.should.equal(3);
      editor.selection.toString().should.eql('8,8');
      return itemBuffer.getString().should.equal('one\ntwo\n\nthree\nfour\nfive\nsix\n');
    });

    it('should insert new split from current if selection is in middle', function() {
      editor.moveSelectionToItems(two, 1, two, 2);
      editor.insertNewline();
      editor.selection.toString().should.eql('6,6');
      return itemBuffer.getString().should.equal('one\nt\no\nthree\nfour\nfive\nsix\n');
    });

    it('should skip over folded content and insert before next visible item', function() {
      editor.setCollapsed([two]);
      editor.moveSelectionToItems(two, 1);
      editor.insertNewline();
      const inserted = four.nextItem;
      inserted!.bodyString.should.equal('wo');
      inserted!.depth.should.equal(2);
      editor.selection.toString().should.eql('6,6');
      return itemBuffer.getString().should.equal('one\nt\nwo\nfive\nsix\n');
    });

    it('should insert new line in empty document', function() {
      one.removeFromParent();
      editor.insertNewline();
      editor.insertNewline();
      return itemBuffer.getString().should.equal('\n\n');
    });

    it('should insert new item at end of indented list', function() {
      editor.moveSelectionToItems(four, 4);
      editor.insertNewline();
      const inserted = four.nextItem;
      inserted!.bodyString.should.equal('');
      inserted!.depth.should.equal(four.depth);
      editor.selection.toString().should.eql('19,19');
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\n\nfive\nsix\n');
    });

    it('should insert new item at end of list', function() {
      editor.moveSelectionToItems(six, 3);
      editor.insertNewline();
      const inserted = six.nextItem;
      inserted!.bodyString.should.equal('');
      inserted!.depth.should.equal(3);
      editor.selection.toString().should.eql('28,28');
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n\n');
    });

    it('should skip over folded content and insert before next visible item when item is partially collpased', function() {
      editor.setCollapsed([two]);
      editor.moveSelectionToItems(five, 1);
      editor.moveLinesRight();
      editor.moveSelectionToItems(two, 1);
      editor.insertNewline();
      const inserted = four.nextItem;
      inserted!.bodyString.should.equal('wo');
      inserted!.depth.should.equal(3);
      return itemBuffer.getString().should.equal('one\nt\nwo\nfive\nsix\n');
    });

    it('should insert empty above current (move current down) if selection at start', function() {
      editor.moveSelectionToItems(two, 0);
      editor.insertNewline();
      (itemBuffer.getLine(2) as ItemSpan).item.should.equal(two);
      editor.selection.toString().should.eql('5,5');
      return itemBuffer.getString().should.equal('one\n\ntwo\nthree\nfour\nfive\nsix\n');
    });

    it('should insert newline ignoring field editor', function() {
      editor.moveSelectionToItems(three, 5);
      editor.insertNewlineWithoutIndent();
      (itemBuffer.getLine(3) as ItemSpan).item.depth.should.equal(1);
      editor.selection.toString().should.eql('14,14');
      return itemBuffer.getString().should.equal('one\ntwo\nthree\n\nfour\nfive\nsix\n');
    });

    it('should insert newline ignoring field editor at end of list', function() {
      editor.moveSelectionToItems(four, 4);
      editor.insertNewlineWithoutIndent();
      (itemBuffer.getLine(4) as ItemSpan).item.depth.should.equal(1);
      editor.selection.toString().should.eql('19,19');
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\n\nfive\nsix\n');
    });

    it('should insert newline after collapsed and before filtered', function() {
      one.appendChildren(outline.createItem('child'));
      root.appendChildren([two, five]);
      editor.itemPathFilter = 'one or six';
      editor.moveSelectionToItems(one, 3);
      editor.insertNewline();
      editor.itemPathFilter = '';
      return itemBuffer.getString().should.equal('one\nchild\n\ntwo\nthree\nfour\nfive\nsix\n');
    });

    it('should autoformat list items', function() {
      one.bodyString = '- one';
      Birch.preferences.set('BAutoformatListsAsYouType', true);
      editor.moveSelectionToRange(4, 4);
      editor.insertNewline();
      return one.firstChild!.bodyString.should.equal('- e');
    });

    return it('should not autoformat list items unless they start with dash space', function() {
      one.bodyString = 'o - ne';
      Birch.preferences.set('BAutoformatListsAsYouType', true);
      editor.moveSelectionToRange(6, 6);
      editor.insertNewline();
      return one.firstChild!.bodyString.should.equal('');
    });
  });

  describe('Serialize', function() {

    it('should serialize empy range', () => editor.serializeRange(0, 0, {type: 'text/plain'}).should.equal(''));

    it('should serialize range in single item', () => editor.serializeRange(0, 1, {type: 'text/plain'}).should.equal('o'));

    it('should serialize range in single indented item', () => editor.serializeRange(5, 1, {type: 'text/plain'}).should.equal('w'));

    it('should serialize full item in plain text', () => editor.serializeRange(0, 4, {type: 'text/plain'}).should.equal('one\n'));

    it('should serialize range accross multiple items', () => editor.serializeRange(2, 4, {type: 'text/plain'}).should.equal('e\n\ttw'));

    it('should serialize range accross multiple indented items', () => editor.serializeRange(5, 4, {type: 'text/plain'}).should.equal('wo\n\tt'));

    it('should serialize range accross hidden items including collapsed items by default', function() {
      editor.setCollapsed(two);
      const {
        length
      } = itemBuffer.getString();
      editor.serializeRange(0, length, {type: 'text/plain'}).should.equal('one\n\ttwo\n\t\tthree\n\t\tfour\n\tfive\n\t\tsix');
      return editor.serializeRange(4, 4, {type: 'text/plain'}).should.equal('two\n\tthree\n\tfour\n');
    });

    it('should serialize range accross hidden items skipping hidden items with no visible ancestor', function() {
      root.appendChildren([two, five]);
      editor.itemPathFilter = 'one or six';
      const {
        length
      } = itemBuffer.getString();
      return editor.serializeRange(0, length, {type: 'text/plain'}).should.equal('one\nfive\n\tsix');
    });

    it('should serialize range to include trailing collapsed items', function() {
      editor.setCollapsed([two, five]);
      const {
        length
      } = itemBuffer.getString();
      return editor.serializeRange(0, length, {type: 'text/plain'}).should.equal('one\n\ttwo\n\t\tthree\n\t\tfour\n\tfive\n\t\tsix');
    });

    it('should serialize range accross hidden items ignoring collapsed items', function() {
      editor.setCollapsed(two);
      const {
        length
      } = itemBuffer.getString();
      editor.serializeRange(0, length, {type: 'text/plain', onlyDisplayed: true}).should.equal('one\n\ttwo\n\tfive\n\t\tsix');
      editor.serializeRange(4, 4, {type: 'text/plain', onlyDisplayed: true}).should.equal('two\n');
      return editor.serializeRange(5, 5, {type: 'text/plain', onlyDisplayed: true}).should.equal('wo\nfi');
    });

    return it('should skip items with no visible ancestor when serilizing', function() {
      root.appendChildren([two, three, four, five, six]);
      editor.itemPathFilter = '//* except (two or six)///*';
      const {
        length
      } = itemBuffer.getString();
      return editor.serializeRange(0, length, {type: 'text/plain', onlyDisplayed: true}).should.equal('one\nthree\nfour\nfive');
    });
  });

  describe('Restorable State', function() {

    it('should encode and decode restorable state', function() {
      editor.setCollapsed([one, two, five]);
      editor.hoistedItem = one;
      editor.focusedItem = two;
      const state = editor.restorableState;

      editor.hoistedItem = null;
      editor.focusedItem = null;
      editor.setExpanded([one, two, five]);

      editor.restorableState = state;
      editor.isCollapsed(one).should.be.true;
      editor.isCollapsed(five).should.be.true;
      editor.isExpanded(two).should.be.true; // since hoisted on save state
      editor.hoistedItem.should.equal(one);
      return editor.focusedItem!.should.equal(two);
    });

    it('should encode and decode restorable state after edits', function() {
      editor.setCollapsed([one, two, five]);
      editor.hoistedItem = one;
      editor.focusedItem = two;
      const state = editor.restorableState;

      editor.hoistedItem = null;
      editor.focusedItem = null;
      editor.setExpanded([one, two, five]);
      root.insertChildrenBefore(outline.createItem('hello'), one);

      editor.restorableState = state;
      // The original passed a silently-ignored second argument to these.
      editor.isCollapsed(one).should.be.true;
      editor.isCollapsed(five).should.be.true;
      editor.isExpanded(two).should.be.true; // since hoisted on save state
      editor.hoistedItem.should.equal(one);
      return editor.focusedItem!.should.equal(two);
    });

    return it('should encode and decode serialized restorable state', function() {
      editor.setCollapsed([one, two, five]);
      editor.hoistedItem = one;
      editor.focusedItem = two;
      const state = editor.serializedRestorableState;

      editor.hoistedItem = null;
      editor.focusedItem = null;
      editor.setExpanded([one, two, five]);

      editor.serializedRestorableState = state;
      editor.isCollapsed(one).should.be.true;
      editor.isCollapsed(five).should.be.true;
      editor.isExpanded(two).should.be.true; // since hoisted on save state
      editor.hoistedItem.should.equal(one);
      return editor.focusedItem!.should.equal(two);
    });
  });

  describe('Replace Range', function() {

    it('should replace folded items with visible ancestors when fully selected', function() {
      editor.setCollapsed(two);
      editor.moveSelectionToRange(4, 8);
      editor.backspace();
      itemBuffer.getString().should.equal('one\nfive\nsix\n');
      two.isInOutline.should.not.be.ok;
      three.isInOutline.should.not.be.ok;
      four.isInOutline.should.not.be.ok;
      return five.isInOutline.should.be.ok;
    });

    it('should replace folded items with visible ancestors when partially selected', function() {
      editor.setCollapsed(two);
      editor.moveSelectionToRange(5, 8);
      editor.backspace();
      itemBuffer.getString().should.equal('one\ntfive\nsix\n');
      two.isInOutline.should.be.ok;
      three.isInOutline.should.not.be.ok;
      four.isInOutline.should.not.be.ok;
      return five.isInOutline.should.not.be.ok;
    });

    it('should not replace folded items without visible ancestors', function() {
      root.appendChildren([two, five]);
      editor.itemPathFilter = '//* except two///*';
      editor.moveSelectionToRange(0, 12);
      editor.backspace();
      itemBuffer.getString().should.equal('\n');
      two.isInOutline.should.be.ok;
      three.isInOutline.should.be.ok;
      four.isInOutline.should.be.ok;
      five.isInOutline.should.not.be.ok;
      return six.isInOutline.should.not.be.ok;
    });

    it('should replace range with items (in plain text)', function() {
      const serialized = editor.serializeRange(4, 10, {type: 'text/plain'});
      const deserializedItems = editor.deserializeItems(serialized, {type: 'text/plain'});
      editor.replaceRangeWithItems(4, 10, deserializedItems!);
      itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
      deserializedItems![0].depth.should.equal(2);
      deserializedItems![0].isInOutline.should.be.ok;
      deserializedItems![0].firstChild!.depth.should.equal(3);
      deserializedItems![0].lastChild!.depth.should.equal(3);
      return two.isInOutline.should.not.be.ok;
    });

    it('should replace full range with string', function() {
      two.removeFromParent();
      five.removeFromParent();
      itemBuffer.getString().should.equal('one\n');
      editor.replaceRangeWithString(0, 3, 'a');
      return itemBuffer.getString().should.equal('a\n');
    });

    it('should append folded items of replace item to preview item', function() {
      editor.setCollapsed([two, five]);
      editor.replaceRangeWithString(7, 1, '');
      itemBuffer.getString().should.equal('one\ntwofive\n');
      editor.setExpanded(root.descendants);
      return itemBuffer.getString().should.equal('one\ntwofive\nthree\nfour\nsix\n');
    });

    it('should replace trailing hidden with visible ancestor', function() {
      editor.setCollapsed([two]);
      editor.moveSelectionToRange(7, 8);
      editor.replaceRangeWithString(7, 1, '');

      editor.setExpanded([two]);
      itemBuffer.getString().should.equal('one\ntwofive\nsix\n');

      editor.setCollapsed([two]);
      editor.moveSelectionToRange(11, 12);
      editor.replaceRangeWithString(11, 1, '');

      editor.setExpanded([two]);
      return itemBuffer.getString().should.equal('one\ntwofive\n');
    });

    it('should replace range before last character in focused view', function() {
      editor.focusedItem = two;
      editor.replaceRangeWithString(14, 0, 'a\nb');
      itemBuffer.getString().should.equal('two\nthree\nfoura\nb\n');
      editor.hoistedItem = root;
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfoura\nb\nfive\nsix\n');
    });

    it('should replace range after last character in focused view', function() {
      editor.focusedItem = two;
      editor.replaceRangeWithString(15, 0, 'a\nb');
      itemBuffer.getString().should.equal('two\nthree\nfour\na\nb\n');
      editor.hoistedItem = root;
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\na\nb\nfive\nsix\n');
    });

    it('should replace full item range of focused item with children', function() {
      editor.focusedItem = two;
      editor.replaceRangeWithString(0, 4, 'a');
      return itemBuffer.getString().should.equal('athree\nfour\n');
    });

    return describe('Trailing newline', function() {

      it('should insert trailing newline after inserting newline', function() {
        editor.replaceRangeWithString(0, itemBuffer.getLength(), 'test');
        editor.nativeEditor.text.should.equal(itemBuffer.getString());
        return itemBuffer.getString().should.equal('test\n');
      });

      it('should insert trailing newline after inserting newline', function() {
        editor.replaceRangeWithString(0, itemBuffer.getLength(), '\n');
        editor.nativeEditor.text.should.equal(itemBuffer.getString());
        return itemBuffer.getString().should.equal('\n\n');
      });

      return it('should ignore replace of last newline', function() {
        editor.replaceRangeWithString(0, itemBuffer.getLength(), '\n');
        editor.replaceRangeWithString(0, itemBuffer.getLength(), '\n');
        editor.nativeEditor.text.should.equal(itemBuffer.getString());
        return itemBuffer.getString().should.equal('\n\n');
      });
    });
  });

  describe('Organize', function() {

    describe('Move Lines', function() {

      it('should move lines up', function() {
        editor.setCollapsed(five);
        editor.moveSelectionToItems(five, 1);
        editor.moveLinesUp();
        editor.isFiltered(five).should.be.ok;
        four.parent!.should.equal(five);
        six.parent!.should.equal(five);
        five.parent!.should.equal(one);
        five.previousSibling!.should.equal(two);
        editor.selection.toString().should.eql('15,15');
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfive\nfour\n');
      });

      it('should move fully selected lines up', function() {
        editor.moveSelectionToItems(five, 0, six, 0);
        editor.moveLinesUp();
        four.parent!.should.equal(five);
        six.parent!.should.equal(five);
        five.parent!.should.equal(one);
        five.previousSibling!.should.equal(two);
        editor.selection.toString().should.eql('14,19');
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfive\nfour\nsix\n');
      });

      it('should move lines up anchoring to previous visible item', function() {
        editor.moveSelectionToItems(one, 0, six, 0);
        editor.moveLinesLeft();
        editor.moveLinesLeft();
        editor.itemPathFilter = 'not w'; // hide two
        editor.moveSelectionToItems(four);
        editor.moveLinesUp();
        editor.itemPathFilter = '';
        return itemBuffer.getString().should.equal('one\nfour\ntwo\nthree\nfive\nsix\n');
      });

      it('should move lines up anchoring to previous visible item (case 2)', function() {
        editor.setCollapsed(two);
        editor.moveSelectionToItems(six);
        editor.moveLinesUp();
        itemBuffer.getString().should.equal('one\ntwo\nsix\nfive\n');
        editor.setExpanded(two);
        return itemBuffer.getString().should.equal('one\ntwo\nsix\nthree\nfour\nfive\n');
      });

      it('should move lines down', function() {
        editor.setCollapsed([two]);
        editor.moveSelectionToItems(two);
        editor.moveLinesDown();
        editor.isFiltered(two).should.be.ok;
        six.parent!.should.equal(two);
        five.parent!.should.equal(one);
        two.previousSibling!.should.equal(five);
        editor.selection.toString().should.eql('9,9');
        return itemBuffer.getString().should.equal('one\nfive\ntwo\nsix\n');
      });

      it('should move lines down past hidden items', function() {
        editor.setCollapsed([two, five]);
        editor.moveSelectionToItems(two);
        editor.moveLinesDown();
        six.parent!.should.equal(five);
        five.parent!.should.equal(one);
        two.previousSibling!.should.equal(five);
        editor.selection.toString().should.eql('9,9');
        return itemBuffer.getString().should.equal('one\nfive\ntwo\n');
      });

      it('should move lines down past collapsed children items', function() {
        editor.setCollapsed(five);
        editor.moveSelectionToItems(two, 0, five, 0);
        editor.moveLinesDown();
        six.parent!.should.equal(five);
        five.parent!.should.equal(one);
        two.previousSibling!.should.equal(five);
        editor.selection.toString().should.eql('9,24');
        return itemBuffer.getString().should.equal('one\nfive\ntwo\nthree\nfour\n');
      });

      it('should move lines down and expand if capture children', function() {
        three.removeFromParent();
        four.removeFromParent();
        editor.moveSelectionToItems(two);
        editor.moveLinesDown();
        six.parent!.should.equal(two);
        two.previousSibling!.should.equal(five);
        editor.isExpanded(two).should.equal(true);
        editor.selection.toString().should.eql('9,9');
        return itemBuffer.getString().should.equal('one\nfive\ntwo\nsix\n');
      });

      it('should not move lines down out of hoisted item', function() {
        editor.hoistedItem = two;
        editor.moveSelectionToItems(three, 1);
        editor.moveLinesDown();
        editor.moveLinesDown();
        return three.previousSibling!.should.equal(four);
      });

      it('should not move lines down out of focused item', function() {
        editor.focusedItem = two;
        editor.moveSelectionToItems(three, 1);
        editor.moveLinesDown();
        editor.isDisplayed(three).should.be.true;
        editor.moveLinesDown();
        editor.isDisplayed(three).should.be.true;
        return three.previousSibling!.should.equal(four);
      });

      it('should not move lines up out of focused item', function() {
        editor.focusedItem = five;
        editor.moveSelectionToItems(six, 1);
        editor.moveLinesUp();
        editor.isDisplayed(six).should.be.true;
        editor.moveLinesUp();
        editor.isDisplayed(six).should.be.true;
        return six.nextItem!.should.equal(five);
      });

      it('should move lines down without changing indent level', function() {
        two.removeFromParent();
        five.removeFromParent();
        root.appendChildren(four);
        three.indent = 3;
        outline.insertItemsBefore(three, four);
        editor.setExpanded(one);
        editor.moveSelectionToItems(one, 1);
        editor.moveLinesDown();
        one.indent.should.equal(1);
        return itemBuffer.getString().should.equal('three\none\nfour\n');
      });

      it('should move lines right', function() {
        editor.setCollapsed(five);
        editor.moveSelectionToItems(five, 1);
        editor.moveLinesRight();
        six.parent!.should.equal(five);
        five.parent!.should.equal(two);
        five.previousSibling!.should.equal(four);
        five.firstChild!.should.equal(six);
        editor.selection.toString().should.eql('20,20');
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\n');
      });

      it('should move lines right special case', function() {
        for (const each of Array.from(outline.root.descendants)) { each.removeFromParent(); }
        one.indent = 1;
        two.indent = 3;
        three.indent = 2;
        four.indent = 1;
        outline.insertItemsBefore([one, two, three, four]);
        editor.moveSelectionToItems(one, 1, two, 1);
        editor.moveLinesRight();
        return root.firstChild!.should.equal(one);
      });

      it('should undo move lines right', function() {
        three.depth.should.equal(3);
        editor.moveSelectionToItems(three, 0);
        editor.moveLinesRight();
        three.depth.should.equal(4);
        editor.outline.undoManager.undo();
        return three.depth.should.equal(3);
      });

      it('should undo move lines right case 2', function() {
        three.removeFromParent();
        four.removeFromParent();
        five.removeFromParent();
        editor.moveSelectionToItems(one, 0, two, 3);
        one.depth.should.equal(1);
        editor.moveLinesRight();
        one.depth.should.equal(2);
        two.indent.should.equal(1);
        two.parent!.should.equal(one);
        editor.outline.undoManager.undo();
        two.parent!.should.equal(one);
        one.depth.should.equal(1);
        return two.indent.should.equal(1);
      });

      it('should move lines left', function() {
        editor.setCollapsed(five);
        editor.moveSelectionToItems(five);
        editor.moveLinesLeft();
        six.parent!.should.equal(five);
        six.indent.should.equal(1);
        five.parent!.should.equal(root);
        five.previousSibling!.should.equal(one);
        editor.selection.toString().should.eql('19,19');
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\n');
      });

      it('should restrict move lines left to hoisted region', function() {
        editor.hoistedItem = two;
        editor.moveSelectionToItems(three, 1);
        editor.moveLinesLeft();
        editor.selection.toString().should.eql('1,1');
        return itemBuffer.getString().should.equal('three\nfour\n');
      });

      it('should restrict move lines left to maintain structure of hidden items', function() {
        editor.setCollapsed(five);
        editor.moveSelectionToItems(one, 0, five, 4);
        editor.moveLinesLeft();
        editor.moveLinesLeft();
        three.depth.should.equal(1);
        four.depth.should.equal(1);
        five.depth.should.equal(1);
        six.depth.should.equal(2);
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\n');
      });

      it('should restrict move lines up to hoisted region', function() {
        editor.hoistedItem = two;
        editor.moveSelectionToItems(three, 1);
        editor.moveLinesUp();
        editor.selection.toString().should.eql('1,1');
        return itemBuffer.getString().should.equal('three\nfour\n');
      });

      return it('should restrict move lines down to hoisted region', function() {
        editor.hoistedItem = two;
        editor.moveSelectionToItems(four, 1);
        editor.moveLinesDown();
        editor.selection.toString().should.eql('7,7');
        return itemBuffer.getString().should.equal('three\nfour\n');
      });
    });

    describe('Group Lines', () => it('should group lines', function() {
      editor.moveSelectionToItems(three, 1, four, 2);
      editor.groupLines();
      return itemBuffer.getString().should.equal('one\ntwo\n\nthree\nfour\nfive\nsix\n');
    }));

    describe('Duplicate Lines', function() {

      it('should duplicate lines', function() {
        editor.moveSelectionToItems(three, 1, four, 2);
        editor.duplicateLines();
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nthree\nfour\nfive\nsix\n');
      });

      return it('should duplicate collapsed lines', function() {
        editor.setCollapsed(two);
        editor.moveSelectionToItems(two);
        editor.duplicateLines();
        return itemBuffer.getString().should.equal('one\ntwo\ntwo\nfive\nsix\n');
      });
    });

    describe('Delete Lines', function() {

      it('should delete lines', function() {
        editor.moveSelectionToItems(five, 1);
        editor.deleteLines();
        return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nsix\n');
      });

      return it('should delete collapsed lines', function() {
        editor.setCollapsed(five);
        editor.moveSelectionToItems(five, 1);
        editor.deleteLines();
        itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\n');
        five.isInOutline.should.be.false;
        six.isInOutline.should.be.false;
        editor.outline.undoManager.undo();
        itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\n');
        five.isInOutline.should.be.true;
        return six.isInOutline.should.be.true;
      });
    });

    describe('Move Branches', function() {

      it('should move branches up', function() {
        editor.setCollapsed([two, five]);
        editor.moveSelectionToItems(five);
        editor.moveBranchesUp();
        one.firstChild!.should.equal(five);
        one.lastChild!.should.equal(two);
        itemBuffer.getString().should.equal('one\nfive\ntwo\n');
        editor.moveBranchesUp();
        one.firstChild!.should.equal(two);
        root.firstChild!.should.equal(five);
        return editor.moveBranchesUp();
      }); // should do nothinbg

      it('should move fully selected branches up', function() {
        editor.moveSelectionToItems(three, 0, four, 0);
        editor.moveBranchesUp();
        return editor.selection.toString().should.eql('4,10');
      });

      it('should move branches down', function() {
        editor.setExpanded(one);
        editor.moveSelectionToItems(two);
        editor.moveBranchesDown();
        one.firstChild!.should.equal(five);
        one.lastChild!.should.equal(five);
        five.firstChild!.should.equal(two);
        editor.moveBranchesDown();
        five.lastChild!.should.equal(two);
        return editor.moveBranchesDown();
      }); // should do nothinbg

      it('should move items left', function() {
        editor.setExpanded(one);
        editor.moveSelectionToItems(two);
        editor.moveBranchesLeft();
        one.firstChild!.should.equal(five);
        one.nextSibling!.should.equal(two);
        editor.moveBranchesLeft(); // should do nothing
        return one.nextSibling!.should.equal(two);
      });

      it('should move items left with prev sibling children selected', function() {
        editor.setExpanded(one);
        editor.setExpanded(two);
        editor.moveSelectionToItems(four, undefined, five);
        editor.moveBranchesLeft();
        two.nextSibling!.should.equal(four);
        return four.nextSibling!.should.equal(five);
      });

      it('should move items right', function() {
        editor.setExpanded(one);
        editor.setExpanded(two);
        editor.moveSelectionToItems(four);
        editor.moveBranchesRight();
        return three.firstChild!.should.equal(four);
      });

      it('should move to same location as current without crash', () => editor.moveBranches([one], one.parent!, one));

      it('should move to same location as current without crash', () => editor.moveBranches([one], one.parent!));

      // These skipped tests document a joinItems/selection.headItem API that
      // doesn't exist (and didn't when they were written) — hence the casts.
      xit('should join items', function() {
        editor.setExpanded(one);
        editor.moveSelectionToItems(one);
        (editor as unknown as { joinItems(): void }).joinItems();
        one.bodyString.should.equal('one two');
        (editor.selection as unknown as { headItem: Item }).headItem.should.equal(one);
        (editor.selection as unknown as { headOffset: number }).headOffset.should.equal(3);
        one.firstChild!.should.equal(three);
        return one.firstChild!.nextSibling!.should.equal(four);
      });

      return xit('should join items and undo', function() {
        editor.setExpanded(one);
        editor.moveSelectionToItems(one);
        (editor as unknown as { joinItems(): void }).joinItems();
        editor.outline.undoManager.undo();
        two.firstChild!.should.equal(three);
        return two.lastChild!.should.equal(four);
      });
    });

    describe('Group', () => it('should group selected branches into new branch', function() {
      editor.moveSelectionToItems(two, 1, five, 0);
      editor.groupBranches();
      editor.selection.toString().should.eql('4,4');
      return itemBuffer.getString().should.equal('one\n\ntwo\nthree\nfour\nfive\nsix\n');
    }));

    describe('Duplicate', () => it('should duplicate selected branches', function() {
      editor.moveSelectionToItems(five, 0, five, 2);
      editor.duplicateBranches();
      editor.selection.toString().should.eql('28,30');
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\nfive\nsix\n');
    }));

    describe('Promote Children', () => it('should promote child branches', function() {
      editor.moveSelectionToItems(two);
      editor.promoteChildBranches();
      editor.selection.toString().should.eql('4,4');
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
    }));

    describe('Demote Trailing Siblings', () => it('should demote trailing sibling branches', function() {
      editor.moveSelectionToItems(two);
      editor.demoteTrailingSiblingBranches();
      editor.selection.toString().should.eql('4,4');
      return itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
    }));

    return describe('Insert Locations', function() {

      it('should calculate insert before location in unfiltered view', () => editor._getInsertBeforeItemFromInsertAfterItemAtDepth(five, one.depth)!.should.equal(six));

      it('should calculate insert before location in filtered view (case 1)', function() {
        const child = outline.createItem('child');
        two.appendChildren(child);
        editor.forceHidden([three, child]);
        return editor._getInsertBeforeItemFromInsertAfterItemAtDepth(two, one.depth)!.should.equal(four);
      });

      it('should calculate insert before location in filtered view (case 2)', function() {
        const child = outline.createItem('child');
        two.appendChildren(child);
        editor.forceHidden([three, child]);
        return editor._getInsertBeforeItemFromInsertAfterItemAtDepth(four, one.depth)!.should.equal(five);
      });

      it('should calculate insert before location in filtered view (case 3)', function() {
        const child = outline.createItem('child');
        two.appendChildren(child);
        editor.forceHidden([three, child]);
        editor._getInsertBeforeItemFromInsertAfterItemAtDepth(four, one.depth)!.should.equal(five);
        return editor._getInsertBeforeItemFromInsertAfterItemAtDepth(four, three.depth)!.should.equal(child);
      });

      return it('should calculate insert before location in filtered view (case 4)', function() {
        editor.forceHidden([four, five, six]);
        return editor._getInsertBeforeItemFromInsertAfterItemAtDepth(three, three.depth - 1)!.should.equal(five);
      });
    });
  });

  describe('Text Attributes', function() {

    it('should toggle formatting', function() {
      editor.moveSelectionToItems(one, 0, one, 2);
      editor.toggleTextAttribute('b');
      one.bodyHTMLString.should.equal('<b>on</b>e');
      editor.toggleTextAttribute('b');
      return one.bodyHTMLString.should.equal('one');
    });

    return xit('should toggle typing formatting tags if collapsed selection', function() {
      // bodyText has never existed on Item (skipped test).
      (one as unknown as { bodyText: string }).bodyText = '';
      editor.moveSelectionToItems(one, 0);
      editor.toggleTextAttribute('B');
      editor.insertText('hello');
      one.bodyHTMLString.should.equal('<b>hello</b>');
      editor.toggleTextAttribute('B');
      editor.insertText('world');
      return one.bodyHTMLString.should.equal('<b>hello</b>world');
    });
  });

  describe('Find', function() {

    it('should include collapsed items in find string', function() {
      editor.setCollapsed(one);
      itemBuffer.getString().should.equal('one\n');
      editor.getFindString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
    });

    it('should limit find string to focused and hoisted branch', function() {
      editor.focusedItem = two;
      editor.getFindString().should.equal('two\nthree\nfour\n');
      editor.focusedItem = null;
      editor.hoistedItem = five;
      editor.getFindString().should.equal('six\n');
      editor.hoistedItem = null;
    });

    it('should map between find and displayed locations', function() {
      editor.setCollapsed(two);
      itemBuffer.getString().should.equal('one\ntwo\nfive\nsix\n');
      editor.getFindString();
      editor.getDisplayedLocationForFindLocation(9).should.equal(-1);
      editor.getDisplayedLocationForFindLocation(20).should.equal(9);
      editor.getFindLocationForDisplayedLocation(9).should.equal(20);
    });

    it('should expand collapsed ancestors to select find range', function() {
      editor.setCollapsed([one, two]);
      editor.getFindString();
      editor.selectFindRange(15, 2);
      editor.isExpanded(one).should.be.true;
      editor.isExpanded(two).should.be.true;
      itemBuffer.getString().should.equal('one\ntwo\nthree\nfour\nfive\nsix\n');
      editor.selection.startItem!.should.equal(four);
      editor.selection.startOffset!.should.equal(1);
      editor.selection.endItem!.should.equal(four);
      editor.selection.endOffset!.should.equal(3);
    });

    it('should reveal find range hidden by filter', function() {
      editor.itemPathFilter = 'six';
      itemBuffer.getString().should.equal('one\nfive\nsix\n');
      editor.getFindString();
      editor.selectFindRange(8, 5);
      editor.isDisplayed(three).should.be.true;
      editor.selection.startItem!.should.equal(three);
      editor.itemPathFilter = '';
    });

    it('should replace in folded item without revealing it', function() {
      editor.setCollapsed(two);
      editor.getFindString();
      editor.replaceFindRange(15, 2, 'OO');
      four.bodyString.should.equal('fOOr');
      editor.isDisplayed(four).should.be.false;
      itemBuffer.getString().should.equal('one\ntwo\nfive\nsix\n');
    });

    it('should replace across items through the text buffer', function() {
      editor.getFindString();
      editor.replaceFindRange(12, 4, '');
      three.bodyString.should.equal('threur');
      four.isInOutline.should.be.false;
    });
  });

  describe('Commands', function() {

    it('should backspace', function() {
      editor.moveSelectionToItems(one, 2, one, 3);
      editor.backspace();
      one.bodyString.should.equal('on');
      editor.backspace();
      return one.bodyString.should.equal('o');
    });

    it('should backspace to delete all', function() {
      editor.moveSelectionToItems(one, 0, six, 3);
      editor.backspace();
      return editor.itemBuffer.getString().should.equal('\n');
    });

    it('should toggle attribute of selected items', function() {
      editor.moveSelectionToItems(one, 0, three, 0);
      editor.toggleAttribute('moose', 'goose');
      one.getAttribute('moose')!.should.equal('goose');
      two.getAttribute('moose')!.should.equal('goose');
      three.hasAttribute('moose').should.be.false;
      editor.toggleAttribute('moose', 'goose');
      one.hasAttribute('moose').should.be.false;
      two.hasAttribute('moose').should.be.false;
      return three.hasAttribute('moose').should.be.false;
    });

    describe('Events', function() {

      it('should not generate outline beginEditing events when hoisting item', function() {
        let didBeginChanges = false;
        const subscription = outline.onDidBeginChanges(() => didBeginChanges = true);
        editor.hoistedItem = two;
        subscription.dispose();
        return didBeginChanges.should.equal(false);
      });

      return it('should not generate outline beginEditing events when changing filter', function() {
        let didBeginChanges = false;
        const subscription = outline.onDidBeginChanges(() => didBeginChanges = true);
        editor.itemPathFilter = 'boo!';
        subscription.dispose();
        return didBeginChanges.should.equal(false);
      });
    });

    return describe('Undo', function() {

      it('should restore selection on undo/redo', function() {
        editor.moveSelectionToRange(0, 1);
        editor.replaceRangeWithString(0, 1, '');
        editor.outline.undoManager.undo();
        editor.selection.toString().should.equal('0,1');
        editor.outline.undoManager.redo();
        return editor.selection.toString().should.equal('0,0');
      });

      it('should not crash when restore null selection on undo/redo', function() {
        editor.moveSelectionToRange(0, 1);
        one.removeFromParent();
        editor.outline.undoManager.undo();
        editor.selection.toString().should.equal('0,1');
        editor.outline.undoManager.redo();
        return editor.selection.toString().should.equal('0,0');
      });

      return it('should not crash when select all and delete and undo in this case', function() {
        editor.replaceRangeWithString(0, editor.textLength, '\ta\nb\nc');
        editor.moveSelectionToRange(0, editor.textLength);

        editor.replaceRangeWithString(0, editor.textLength, '');
        editor.textLength.should.equal(1);
        editor.outline.undoManager.undo();
        editor.getTextInRange(0, editor.textLength).should.equal('\ta\nb\nc\n');
        editor.outline.undoManager.redo();
        return editor.getTextInRange(0, editor.textLength).should.equal('\n');
      });
    });
  });

  describe('Geometry', () => it('should get rect for range', function() {
    editor.getRectForRange(0, 0).should.eql({x: 0, y: 0, width: 100, height: 10});
    editor.getRectForRange(0, 3).should.eql({x: 0, y: 0, width: 100, height: 10});
    editor.getRectForRange(0, 4).should.eql({x: 0, y: 0, width: 100, height: 20});
    return editor.getRectForRange(4, 2).should.eql({x: 0, y: 10, width: 100, height: 10});
  }));

  describe('Native Editor Updates', function() {

    beforeEach(function() {
      simple.mock(nativeEditor, '_setSelectedRange');
      simple.mock(nativeEditor, '_setScrollPoint');
      simple.mock(nativeEditor, 'invalidateAttributesForCharacterRange');
      simple.mock(nativeEditor, 'replaceCharactersInRangeWithString');
      return simple.mock(nativeEditor, '_didEndEditing');
    });

    it('should minimally update native editor when replacing range', function() {
      editor.moveSelectionToRange(4, 4);
      editor.replaceRangeWithString(4, 0, 'a');
      asMock(nativeEditor.replaceCharactersInRangeWithString).callCount.should.equal(1);
      asMock(nativeEditor.replaceCharactersInRangeWithString).lastCall.args[0].should.eql({location: 4, length: 0});
      asMock(nativeEditor.replaceCharactersInRangeWithString).lastCall.args[1].should.eql('a');
      asMock(nativeEditor._setScrollPoint).callCount.should.equal(2);
      asMock(nativeEditor._setSelectedRange).callCount.should.equal(2);
      asMock(nativeEditor._setSelectedRange).lastCall.args[0].should.eql({location: 5, length: 0});
      return asMock(nativeEditor._didEndEditing).callCount.should.equal(1);
    });

    it('should minimally update native editor when insert newline', function() {
      editor.moveSelectionToRange(2, 2);
      editor.insertNewline();
      asMock(nativeEditor.replaceCharactersInRangeWithString).callCount.should.equal(2);
      asMock(nativeEditor._setScrollPoint).callCount.should.equal(2);
      asMock(nativeEditor._setSelectedRange).callCount.should.equal(2);
      return asMock(nativeEditor._didEndEditing).callCount.should.equal(3);
    });

    return it('should minimally update native editor when insert item', function() {
      editor.moveSelectionToRange(2, 2);
      editor.insertItem('hello');
      asMock(nativeEditor.replaceCharactersInRangeWithString).callCount.should.equal(1);
      asMock(nativeEditor._setScrollPoint).callCount.should.equal(2);
      asMock(nativeEditor._setSelectedRange).callCount.should.equal(2);
      return asMock(nativeEditor._didEndEditing).callCount.should.equal(2);
    });
  });

  return describe('Performance', () => it('should style 10,000 items', function() {
    const lineList = [];
    for (let i = 0; i <= 5000; i++) {
      lineList.push('hello world');
    }
    const lines = lineList.join('\n');

    editor.replaceRangeWithString(0, 0, lines);
    for (const each of editor.outline.root.descendants) {
      if (each.bodyString.length > 5) {
        each.addBodyAttributeInRange('b', {}, 1, 2);
        each.addBodyAttributeInRange('i', {}, 2, 2);
      }
    }

    const ids = editor.outline.root.descendants.map(each => each.id);

    if (typeof console.profile === 'function') {
      console.profile('Compute Style Metadata');
    }
    console.time('Compute Style Metadata');
    itemBuffer.updateOutline(() => editor.getComputedStyleMetadataForItemIDs(ids));
    console.timeEnd('Compute Style Metadata');
    return (typeof console.profileEnd === 'function' ? console.profileEnd() : undefined);
  }));
});