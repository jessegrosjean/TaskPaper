// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
import { LineBuffer } from '../src/line-buffer';
import { Outline } from 'birch-outline/src/outline';
import chai from 'chai';
const should = chai.should();

describe('LineBuffer', function() {
  let [lineBuffer, bufferSubscription, indexDidChangeExpects] = Array.from([]);

  beforeEach(function() {
    lineBuffer = new LineBuffer();
    return bufferSubscription = lineBuffer.onDidChange(function(e) {
      if (indexDidChangeExpects) {
        const exp = indexDidChangeExpects.shift();
        return exp(e);
      }
    });
  });

  afterEach(function() {
    if (indexDidChangeExpects) {
      indexDidChangeExpects.length.should.equal(0);
      indexDidChangeExpects = null;
    }
    bufferSubscription.dispose();
    lineBuffer.destroy();
    return Outline.outlines.length.should.equal(0);
  });

  it('starts empty', function() {
    lineBuffer.getLength().should.equal(0);
    lineBuffer.getLineCount().should.equal(0);
    return lineBuffer.toString().should.equal('');
  });

  describe('Insert Text', function() {

    it('creates line for string with no newlines', function() {
      indexDidChangeExpects = [
        function(e) {
          e.location.should.equal(0);
          e.replacedLength.should.equal(0);
          return e.insertedString.should.equal('one\n');
        }
      ];
      lineBuffer.insertString(0, 'one');
      return lineBuffer.toString().should.equal('(one\n)');
    });

    it('creates lines for string with single newline', function() {
      lineBuffer.insertString(0, 'one\ntwo');
      return lineBuffer.toString().should.equal('(one\n)(two\n)');
    });

    it('creates lines for string with multiple newlines', function() {
      lineBuffer.insertString(0, 'one\ntwo\n');
      return lineBuffer.toString().should.equal('(one\n)(two\n)(\n)');
    });

    it('inserts just about anywhere and still works', function() {
      lineBuffer.insertString(0, 'one\ntwo');

      lineBuffer.insertString(7, '\n');
      lineBuffer.toString().should.equal('(one\n)(two\n)(\n)');

      lineBuffer.insertString(0, '\n');
      lineBuffer.toString().should.equal('(\n)(one\n)(two\n)(\n)');

      lineBuffer.insertString(9, 'a\n');
      lineBuffer.toString().should.equal('(\n)(one\n)(two\n)(a\n)(\n)');

      lineBuffer.insertString(2, '\na\n');
      return lineBuffer.toString().should.equal('(\n)(o\n)(a\n)(ne\n)(two\n)(a\n)(\n)');
    });

    it('insert string before last character in buffer', function() {
      lineBuffer.insertString(0, 'one');
      lineBuffer.insertString(3, 'a\nb');
      return lineBuffer.toString().should.equal('(onea\n)(b\n)');
    });

    return it('insert string after last character in buffer', function() {
      lineBuffer.insertString(0, 'one');
      lineBuffer.insertString(4, 'a\nb');
      return lineBuffer.toString().should.equal('(one\n)(a\n)(b\n)');
    });
  });

  describe('Delete Text', function() {

    it('joins lines when separating \n is deleted', function() {
      lineBuffer.insertString(0, 'one\ntwo');
      lineBuffer.deleteRange(3, 1);
      return lineBuffer.toString().should.equal('(onetwo\n)');
    });

    it('joins trailing end line when separating \n is deleted', function() {
      lineBuffer.insertString(0, 'one\ntwo\n');
      lineBuffer.deleteRange(7, 1);
      return lineBuffer.toString().should.equal('(one\n)(two\n)');
    });

    it('removes line when its text is fully deleted', function() {
      lineBuffer.insertString(0, 'one\ntwo\nthree');
      const spanToDelete = lineBuffer.getSpan(1);
      const spanNotToDelete = lineBuffer.getSpan(2);
      lineBuffer.deleteRange(4, 4);
      should.equal(spanToDelete.indexParent, null);
      spanNotToDelete.should.equal(lineBuffer.getSpan(1));
      return lineBuffer.toString().should.equal('(one\n)(three\n)');
    });

    it('removes line when its text is fully deleted and paritally selected line follows', function() {
      lineBuffer.insertString(0, 'one\ntwo\nthree');
      const spanNotToDelete = lineBuffer.getSpan(1);
      const spanToDelete = lineBuffer.getSpan(2);
      lineBuffer.deleteRange(4, 6);
      should.equal(spanToDelete.indexParent, null);
      spanNotToDelete.should.equal(lineBuffer.getSpan(1));
      return lineBuffer.toString().should.equal('(one\n)(ree\n)');
    });

    it('should fail to delete trailing newline', function() {
      lineBuffer.insertString(0, 'one');
      indexDidChangeExpects = [
        function(e) {
          e.location.should.equal(3);
          e.replacedLength.should.equal(1);
          return e.insertedString.should.equal('\n');
        }
      ];
      lineBuffer.deleteRange(3, 1, '');
      return lineBuffer.toString().should.equal('(one\n)');
    });

    return it('should delete all', function() {
      lineBuffer.insertString(0, 'one');
      indexDidChangeExpects = [
        function(e) {
          e.location.should.equal(0);
          e.replacedLength.should.equal(4);
          return e.insertedString.should.equal('\n');
        }
      ];
      lineBuffer.deleteRange(0, 4, '');
      return lineBuffer.toString().should.equal('(\n)');
    });
  });

  describe('Replace Text', function() {

    it('replaces text', function() {
      lineBuffer.insertString(0, 'Hello world!');
      lineBuffer.replaceRange(3, 5, '');
      return lineBuffer.toString().should.equal('(Helrld!\n)');
    });

    it('replaces text overlapping lines (not fully selected) case 1', function() {
      lineBuffer.insertString(0, 'one\ntwo\nthree');
      const spanNotToDelete = lineBuffer.getSpan(0);
      const spanToDelete = lineBuffer.getSpan(1);
      lineBuffer.replaceRange(2, 3, 'hello');
      spanNotToDelete.should.equal(lineBuffer.getSpan(0));
      should.equal(spanToDelete.indexParent, null);
      return lineBuffer.toString().should.equal('(onhellowo\n)(three\n)');
    });

    it('replaces text overlapping lines (not fully selected) case 2', function() {
      lineBuffer.insertString(0, 'one\ntwo\nthree');
      const spanNotToDelete = lineBuffer.getSpan(1);
      const spanToDelete = lineBuffer.getSpan(2);
      lineBuffer.replaceRange(4, 6, 'hello');
      spanNotToDelete.should.equal(lineBuffer.getSpan(1));
      should.equal(spanToDelete.indexParent, null);
      return lineBuffer.toString().should.equal('(one\n)(helloree\n)');
    });

    return it('replaces text fully overlapping lines', function() {
      lineBuffer.insertString(0, 'one\ntwo\nthree');
      const spanToDelete = lineBuffer.getSpan(1);
      const spanNotToChange = lineBuffer.getSpan(2);
      lineBuffer.replaceRange(4, 4, 'hello\n');
      should.equal(spanToDelete.indexParent, null);
      spanNotToChange.should.equal(lineBuffer.getSpan(2));
      return lineBuffer.toString().should.equal('(one\n)(hello\n)(three\n)');
    });
  });

  describe('Spans', function() {

    it('adds newline to last span when spans inserted after it', function() {
      lineBuffer.insertSpans(0, [lineBuffer.createSpan('one'), lineBuffer.createSpan('two')]);
      lineBuffer.insertSpans(0, [lineBuffer.createSpan('zero')]);
      lineBuffer.insertSpans(3, [lineBuffer.createSpan('three')]);
      return lineBuffer.toString().should.equal('(zero\n)(one\n)(two\n)(three\n)');
    });

    return it('removes newline from span when it becomes the last span', function() {
      lineBuffer.insertString(0, 'one\ntwo\nthree');
      lineBuffer.removeSpans(0, 1);
      lineBuffer.toString().should.equal('(two\n)(three\n)');
      lineBuffer.removeSpans(1, 1);
      return lineBuffer.toString().should.equal('(two\n)');
    });
  });

  return describe('Events', function() {

    it('posts change events when updating text in line', function() {
      lineBuffer.insertSpans(0, [
        lineBuffer.createSpan('a'),
        lineBuffer.createSpan('b'),
        lineBuffer.createSpan('c')
      ]);
      indexDidChangeExpects = [
        function(e) {
          e.location.should.equal(0);
          e.replacedLength.should.equal(1);
          return e.insertedString.should.equal('moose');
        }
      ];
      return lineBuffer.replaceRange(0, 1, 'moose');
    });

    it('posts change events when inserting lines', function() {
      indexDidChangeExpects = [
        function(e) {
          e.location.should.equal(0);
          e.replacedLength.should.equal(0);
          return e.insertedString.should.equal('a\nb\nc\n');
        },
        function(e) {
          e.location.should.equal(6);
          e.replacedLength.should.equal(0);
          return e.insertedString.should.equal('d\n');
        }
      ];
      lineBuffer.insertSpans(0, [
        lineBuffer.createSpan('a'),
        lineBuffer.createSpan('b'),
        lineBuffer.createSpan('c')
      ]);
      return lineBuffer.insertSpans(3, [
        lineBuffer.createSpan('d')
      ]);
  });

    it('posts change events when removing lines', function() {
      lineBuffer.insertSpans(0, [
        lineBuffer.createSpan('a'),
        lineBuffer.createSpan('b'),
        lineBuffer.createSpan('c')
      ]);
      indexDidChangeExpects = [
        function(e) {
          e.location.should.equal(4);
          e.replacedLength.should.equal(2);
          return e.insertedString.should.equal('');
        }
      ];
      return lineBuffer.removeSpans(2, 1);
    });

    return it('posts change events when removing all lines', function() {
      lineBuffer.insertSpans(0, [
        lineBuffer.createSpan('a'),
        lineBuffer.createSpan('b'),
        lineBuffer.createSpan('c')
      ]);
      indexDidChangeExpects = [
        function(e) {
          e.location.should.equal(0);
          e.replacedLength.should.equal(6);
          return e.insertedString.should.equal('');
        }
      ];
      return lineBuffer.removeSpans(0, 3);
    });
  });
});