// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
const { Outline, ItemSerializer }  = require('birch-outline');
const loadOutlineFixture = require('./load-outline-fixture');
const OutlineSidebar = require('../src/outline-sidebar');
const OutlineEditor = require('../src/outline-editor');
const should = require('chai').should();
const simple = require('simple-mock');

describe('OutlineSidebar', function() {
  let [outline, root, one, two, three, four, five, six, editor, nativeEditor, itemBuffer, sidebar] = Array.from([]);

  beforeEach(function() {
    ({outline, root, one, two, three, four, five, six} = loadOutlineFixture(ItemSerializer.TaskPaperType));
    editor = new OutlineEditor(outline);
    sidebar = new OutlineSidebar(editor);
    sidebar.query.options = {}; // disable debounce
    ({
      nativeEditor
    } = editor);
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
    sidebar.destroyed.should.equal(true);
    return simple.restore();
  });

  it('should select home by default', () => sidebar.selectedItem.should.equal(sidebar.homeItem));

  it('should include projects in sidebar', function() {
    sidebar.attachedSidebarItemForID(one.id).title.should.equal('one');
    sidebar.attachedSidebarItemForID(two.id).title.should.equal('two');
    return sidebar.attachedSidebarItemForID(five.id).title.should.equal('five');
  });

  it('should not inclinde project unless all ancestors are also projects', function() {
    one.setAttribute('data-type', 'task');
    should.not.exist(sidebar.attachedSidebarItemForID(one.id));
    should.not.exist(sidebar.attachedSidebarItemForID(two.id));
    return should.not.exist(sidebar.attachedSidebarItemForID(five.id));
  });

  it('should not include in sidebar unless is project', () => should.not.exist(sidebar.idsToSidebarItemsMap.get(three.id)));

  return it('should update hoistedItem and filter on user selection change', function() {
    sidebar.selectedItem = outline.root.id;
    sidebar.selectedItem.title.should.equal('Home');
    editor.hoistedItem.should.equal(outline.root);
    editor.itemPathFilter.should.equal('');

    sidebar.selectedItem = one.id;
    sidebar.selectedItem.title.should.equal('one');
    editor.hoistedItem.should.equal(outline.root);
    return editor.focusedItem.should.equal(one);
  });
});