// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS205: Consider reworking code to avoid use of IIFEs
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
const SpanLeaf = require('./span-leaf');

class SpanBranch {

  constructor(children) {
    this.children = children;
    this.indexParent = null;
    let spanCount = 0;
    let length = 0;
    let height = 0;
    for (var each of Array.from(this.children)) {
      each.indexParent = this;
      spanCount += each.getSpanCount();
      length += each.getLength();
      height += each.getHeight();
    }
    this.spanCount = spanCount;
    this.length = length;
    this.height = height;
  }

  clone() {
    const children = [];
    for (var each of Array.from(this.children)) {
      children.push(each.clone());
    }
    return new this.constructor(children);
  }

  /*
  Section: Characters
  */

  getLength() {
    return this.length;
  }

  getString() {
    const strings = [];
    for (var each of Array.from(this.children)) {
      strings.push(each.getString());
    }
    return strings.join('');
  }

  getLocation(child) {
    let length = (this.indexParent != null ? this.indexParent.getLocation(this) : undefined) || 0;
    if (child) {
      for (var each of Array.from(this.children)) {
        if (each === child) {
          break;
        }
        length += each.getLength();
      }
    }
    return length;
  }

  getSpanInfoAtLocation(location, spanIndex, spanLocation, spanYOffset) {
    if (spanIndex == null) { spanIndex = 0; }
    if (spanLocation == null) { spanLocation = 0; }
    if (spanYOffset == null) { spanYOffset = 0; }
    for (var each of Array.from(this.children)) {
      var childLength = each.getLength();
      if (location > childLength) {
        location -= childLength;
        spanIndex += each.getSpanCount();
        spanLocation += childLength;
        spanYOffset += each.getHeight();
      } else {
        return each.getSpanInfoAtLocation(location, spanIndex, spanLocation, spanYOffset);
      }
    }
  }

  /*
  Section: Y-Offset
  */

  getHeight() {
    return this.height;
  }

  getYOffset(child) {
    let yOffset = (this.indexParent != null ? this.indexParent.getYOffset(this) : undefined) || 0;
    if (child) {
      for (var each of Array.from(this.children)) {
        if (each === child) {
          break;
        }
        yOffset += each.getHeight();
      }
    }
    return yOffset;
  }

  getSpanInfoAtYOffset(yOffset, spanIndex, spanLocation, spanYOffset) {
    if (spanIndex == null) { spanIndex = 0; }
    if (spanLocation == null) { spanLocation = 0; }
    if (spanYOffset == null) { spanYOffset = 0; }
    const overshoot = Math.max(0, yOffset - this.height);
    yOffset = Math.min(yOffset, this.height);
    for (var each of Array.from(this.children)) {
      var childHeight = each.getHeight();
      if (yOffset > childHeight) {
        yOffset -= childHeight;
        spanIndex += each.getSpanCount();
        spanLocation += each.getLength();
        spanYOffset += childHeight;
      } else {
        return each.getSpanInfoAtYOffset(yOffset + overshoot, spanIndex, spanLocation, spanYOffset);
      }
    }
  }

  /*
  Section: Spans
  */

  getSpanCount() {
    return this.spanCount;
  }

  getSpan(index) {
    for (var each of Array.from(this.children)) {
      var childSpanCount = each.getSpanCount();
      if (index >= childSpanCount) {
        index -= childSpanCount;
      } else {
        return each.getSpan(index);
      }
    }
  }

  getSpanIndex(child) {
    let index = (this.indexParent != null ? this.indexParent.getSpanIndex(this) : undefined) || 0;
    if (child) {
      for (var each of Array.from(this.children)) {
        if (each === child) {
          break;
        }
        index += each.getSpanCount();
      }
    }
    return index;
  }

  getSpans(start, count) {
    if (start == null) { start = 0; }
    if (count == null) { count = this.getSpanCount() - start; }

    const spans = [];
    this.iterateSpans(start, count, span => spans.push(span));
    return spans;
  }

  iterateSpans(spanIndex, count, operation) {
    for (var child of Array.from(this.children)) {
      var childSpanCount = child.getSpanCount();
      if (spanIndex < childSpanCount) {
        var used = Math.min(count, childSpanCount - spanIndex);
        if (child.iterateSpans(spanIndex, used, operation) === false) {
          return false;
        }
        if ((count -= used) === 0) {
          break;
        }
        spanIndex = 0;
      } else {
        spanIndex -= childSpanCount;
      }
    }
  }

  insertSpans(spanIndex, spans) {
    this.spanCount += spans.length;

    for (var each of Array.from(spans)) {
      this.length += each.getLength();
      this.height += each.getHeight();
    }

    return (() => {
      const result = [];
      for (let i = 0; i < this.children.length; i++) {
        var child = this.children[i];
        var childSpanCount = child.getSpanCount();
        if (spanIndex <= childSpanCount) {
          child.insertSpans(spanIndex, spans);
          if (child instanceof SpanLeaf && (child.children.length > 50)) {
            while (child.children.length > 50) {
              var spilled = child.children.splice(child.children.length - 25, 25);
              var newleaf = new SpanLeaf(spilled);
              child.length -= newleaf.length;
              child.height -= newleaf.height;
              this.children.splice(i + 1, 0, newleaf);
              newleaf.indexParent = this;
            }
            this.maybeSpill();
          }
          break;
        }
        result.push(spanIndex -= childSpanCount);
      }
      return result;
    })();
  }

  removeSpans(spanIndex, removeCount) {
    let child;
    this.spanCount -= removeCount;
    let i = 0;
    while ((child = this.children[i])) {
      var childSpanCount = child.getSpanCount();
      if (spanIndex < childSpanCount) {
        var childDeleteCount = Math.min(removeCount, childSpanCount - spanIndex);
        var childOldLength = child.getLength();
        var childOldHeight = child.getHeight();
        child.removeSpans(spanIndex, childDeleteCount);
        this.length -= (childOldLength - child.getLength());
        this.height -= (childOldHeight - child.getHeight());
        if (childSpanCount === childDeleteCount) {
          this.children.splice(i--, 1);
          child.indexParent = null;
        }
        if ((removeCount -= childDeleteCount) === 0) {
          break;
        }
        spanIndex = 0;
      } else {
        spanIndex -= childSpanCount;
      }
      i++;
    }
    return this.maybeCollapse(removeCount);
  }

  mergeSpans(spanIndex, count) {
    // Never called? I guess could be called later by attributed string
    // implemention to merge duplicate attribute runs
    const prev = null;
    let removeStart = spanIndex;
    const removeRanges = [];
    let removeRange = null;
    this.iterateSpans(spanIndex, count, function(each) {
      if (prev != null ? prev.mergeWithSpan(each) : undefined) {
        if (!removeRange) {
          removeRange = {spanIndex: removeStart({count: 0})};
          removeRanges.push(removeRange);
        }
        return removeRange.count++;
      } else {
        removeRange = null;
        return removeStart++;
      }
    });
    return (() => {
      const result = [];
      for (var each of Array.from(removeRanges)) {
        result.push(this.removeSpans(each.spanIndex, each.count));
      }
      return result;
    })();
  }

  /*
  Section: Tree Balance
  */

  maybeSpill() {
    if (this.children.length <= 10) {
      return;
    }

    let current = this;
    while (current.children.length > 10) {
      var spilled = current.children.splice(current.children.length - 5, 5);
      var sibling = new SpanBranch(spilled);
      if (current.indexParent) {
        current.spanCount -= sibling.spanCount;
        current.length -= sibling.length;
        current.height -= sibling.height;
        var index = current.indexParent.children.indexOf(current);
        current.indexParent.children.splice(index + 1, 0, sibling);
      } else {
        var copy = new SpanBranch(current.children);
        copy.indexParent = current;
        current.children = [copy, sibling];
        current = copy;
      }
      sibling.indexParent = current.indexParent;
    }
    return current.indexParent.maybeSpill();
  }

  maybeCollapse(removeCount) {
    if ((this.spanCount - removeCount) > 25) {
      return;
    }

    if ((this.children.length > 1) || !(this.children[0] instanceof SpanLeaf)) {
      const spans = [];
      this.collapse(spans);
      this.children = [new SpanLeaf(spans)];
      return this.children[0].indexParent = this;
    }
  }

  collapse(spans) {
    return Array.from(this.children).map((each) =>
      each.collapse(spans));
  }
}

module.exports = SpanBranch;