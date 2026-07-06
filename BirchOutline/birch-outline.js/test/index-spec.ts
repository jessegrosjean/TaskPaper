// @ts-nocheck
// Guards the Swift-facing export surface: these exact property names become
// the `birchoutline` IIFE global that BirchScriptContext reads via
// forProperty(...). A failure here means the bundle shape changed.
const should = require('chai').should();

describe('index exports', () =>
  it('should expose exactly the frozen Swift-facing export names', function() {
    const birchoutline = require('../src/index');
    Object.keys(birchoutline).sort().should.eql([
      'AttributedString',
      'Birch',
      'DateTime',
      'Extensions',
      'Item',
      'ItemPath',
      'ItemPathQuery',
      'ItemSerializer',
      'Mutation',
      'Outline',
      'Span',
      'SpanBuffer',
      'shortid',
      'util',
    ]);
    (typeof birchoutline.Outline).should.equal('function');
    (typeof birchoutline.Item).should.equal('function');
  }));
