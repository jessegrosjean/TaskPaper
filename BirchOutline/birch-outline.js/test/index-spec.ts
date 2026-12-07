// Guards the Swift-facing export surface: these exact property names become
// the `birchoutline` IIFE global that BirchScriptContext reads via
// forProperty(...). A failure here means the bundle shape changed.
import * as chai from 'chai';
import birchoutline = require('../src/index');
chai.should();

describe('index exports', () =>
  it('should expose exactly the frozen Swift-facing export names', function() {
    Object.keys(birchoutline).sort().should.eql([
      'AttributedString',
      'Automation',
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
