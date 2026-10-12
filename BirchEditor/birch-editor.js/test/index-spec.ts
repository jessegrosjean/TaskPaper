// Guards the Swift-facing export surface: these exact property names become
// the `bircheditor` IIFE global that Swift reads via forProperty(...). A
// failure here means the bundle shape changed.
import chai from 'chai';
import bircheditor = require('../src/index');
chai.should();

describe('index exports', () =>
  it('should expose exactly the frozen Swift-facing export names', function() {
    Object.keys(bircheditor).sort().should.eql([
      'Automation',
      'Birch',
      'ChoicePalette',
      'DateTime',
      'Item',
      'ItemPath',
      'Mutation',
      'Outline',
      'OutlineEditor',
      'OutlineSidebar',
      'StyleSheet',
      'searchesConfigurationOutline',
      'tagsConfigurationOutline',
      'taskPaperPluginInitFunction',
      'writeRoomPluginInitFunction',
    ]);
    (typeof bircheditor.Automation.dispatchForEditor).should.equal('function');
  }));
