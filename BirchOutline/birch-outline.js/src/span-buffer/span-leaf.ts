// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * DS202: Simplify dynamic range loops
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
class SpanLeaf {

  constructor(children) {
    this.children = children;
    this.indexParent = null;
    let length = 0;
    let height = 0;
    for (var each of Array.from(this.children)) {
      each.indexParent = this;
      length += each.getLength();
      height += each.getHeight();
    }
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
        spanIndex++;
        spanLocation += childLength;
        spanYOffset += each.getHeight();
      } else {
        return {
          span: each,
          location,
          spanIndex,
          spanLocation,
          spanYOffset
        };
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
        spanIndex++;
        spanLocation += each.getLength();
        spanYOffset += childHeight;
      } else {
        return {
          span: each,
          yOffset: yOffset + overshoot,
          spanIndex,
          spanLocation,
          spanYOffset
        };
      }
    }
  }

  /*
  Section: Spans
  */

  getSpanCount() {
    return this.children.length;
  }

  getSpan(index) {
    return this.children[index];
  }

  getSpanIndex(child) {
    let index = (this.indexParent != null ? this.indexParent.getSpanIndex(this) : undefined) || 0;
    if (child) {
      index += this.children.indexOf(child);
    }
    return index;
  }

  iterateSpans(start, count, operation) {
    for (let i = start, end = start + count, asc = start <= end; asc ? i < end : i > end; asc ? i++ : i--) {
      if (operation(this.children[i]) === false) {
        return false;
      }
    }
  }

  insertSpans(index, spans) {
    for (var each of Array.from(spans)) {
      each.indexParent = this;
      this.length += each.getLength();
      this.height += each.getHeight();
    }
    return this.children = this.children.slice(0, index).concat(spans).concat(this.children.slice(index));
  }

  removeSpans(start, removeCount) {
    const end = start + removeCount;
    for (let i = start, end1 = end, asc = start <= end1; asc ? i < end1 : i > end1; asc ? i++ : i--) {
      var each = this.children[i];
      each.indexParent = null;
      this.length -= each.getLength();
      this.height -= each.getHeight();
    }
    return this.children.splice(start, removeCount);
  }

  /*
  Section: Util
  */

  collapse(spans) {
    return Array.from(this.children).map((each) =>
      spans.push(each));
  }
}

module.exports = SpanLeaf;