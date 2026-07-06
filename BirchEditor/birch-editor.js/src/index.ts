// @ts-nocheck
// module.exports becomes the `bircheditor` global in the esbuild IIFE
// bundle (a CommonJS entry's exports object is exposed as the global, same
// shape webpack produced). Swift reads these exact property names via
// jsBirchExports.forProperty(...) — keep them stable.
const { Outline, Item, Mutation, ItemPath, DateTime } = require('birch-outline');
const configurationOutlines = require('./configuration-outlines');
const OutlineSidebar = require('./outline-sidebar');
const OutlineEditor = require('./outline-editor');
const ChoicePalette = require('./choice-palette');
const StyleSheet = require('./style-sheet');
const Birch = require('./birch');

const taskPaperPluginInitFunction = require('./plugins/taskpaper');
const writeRoomPluginInitFunction = require('./plugins/writeroom');

module.exports = {
  Birch,
  OutlineSidebar,
  OutlineEditor,
  ChoicePalette,
  StyleSheet,
  ItemPath,
  DateTime,
  Outline,
  Item,
  Mutation,
  searchesConfigurationOutline: configurationOutlines.searches,
  tagsConfigurationOutline: configurationOutlines.tags,
  taskPaperPluginInitFunction,
  writeRoomPluginInitFunction
};
