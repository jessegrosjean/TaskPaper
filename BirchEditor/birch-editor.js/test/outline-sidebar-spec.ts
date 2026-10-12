import { Outline } from 'birch-outline/src/outline';
import type { Item } from 'birch-outline/src/item';
import { ItemSerializer } from 'birch-outline/src/item-serializer';
import { loadOutlineFixture } from './load-outline-fixture';
import { OutlineSidebar } from '../src/outline-sidebar';
import { OutlineEditor } from '../src/outline-editor';
import type { ItemBuffer } from '../src/item-buffer';
import chai from 'chai';
import * as simple from 'simple-mock';
const should = chai.should();

describe('OutlineSidebar', function() {
  let outline: Outline, one: Item, two: Item, three: Item, five: Item, six: Item;
  let editor: OutlineEditor, itemBuffer: ItemBuffer, sidebar: OutlineSidebar;

  beforeEach(function() {
    ({outline, one, two, three, five, six} = loadOutlineFixture(ItemSerializer.TaskPaperType));
    editor = new OutlineEditor(outline);
    sidebar = new OutlineSidebar(editor);
    sidebar.query.options = {}; // disable debounce
    OutlineEditor.addOutlineEditor(editor);
    ({
      itemBuffer
    } = editor);
    one.setAttribute('data-type', 'project');
    two.setAttribute('data-type', 'project');
    five.setAttribute('data-type', 'project');
    return six.setAttribute('data-search', '//not @done');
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
    sidebar.destroyed!.should.equal(true);
    return simple.restore();
  });

  it('should select home by default', () => sidebar.selectedItem!.should.equal(sidebar.homeItem));

  it('should include projects in sidebar', function() {
    sidebar.attachedSidebarItemForID(one.id)!.title.should.equal('one');
    sidebar.attachedSidebarItemForID(two.id)!.title.should.equal('two');
    return sidebar.attachedSidebarItemForID(five.id)!.title.should.equal('five');
  });

  it('should not inclinde project unless all ancestors are also projects', function() {
    one.setAttribute('data-type', 'task');
    should.not.exist(sidebar.attachedSidebarItemForID(one.id));
    should.not.exist(sidebar.attachedSidebarItemForID(two.id));
    return should.not.exist(sidebar.attachedSidebarItemForID(five.id));
  });

  it('should not include in sidebar unless is project', () => should.not.exist(sidebar.idsToSidebarItemsMap.get(three.id)));

  it('should label the filter with its saved search title', function() {
    should.not.exist(sidebar.itemPathFilterLabel);

    sidebar.selectedItem = `search-${six.id}`;
    editor.itemPathFilter.should.equal('//not @done');
    sidebar.itemPathFilterLabel!.should.equal('six');

    editor.itemPathFilter = '//@done';
    should.not.exist(sidebar.itemPathFilterLabel);

    editor.itemPathFilter = '//not @done';
    sidebar.itemPathFilterLabel!.should.equal('six');

    six.replaceBodyRange(0, 3, 'Undone');
    sidebar.itemPathFilterLabel!.should.equal('Undone');

    editor.itemPathFilter = '';
    should.not.exist(sidebar.itemPathFilterLabel);
  });

  return it('should update hoistedItem and filter on user selection change', function() {
    sidebar.selectedItem = outline.root.id;
    sidebar.selectedItem!.title.should.equal('Home');
    editor.hoistedItem.should.equal(outline.root);
    editor.itemPathFilter.should.equal('');

    sidebar.selectedItem = one.id;
    sidebar.selectedItem!.title.should.equal('one');
    editor.hoistedItem.should.equal(outline.root);
    return editor.focusedItem!.should.equal(one);
  });
});
