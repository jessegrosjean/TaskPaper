// The exported object becomes the `bircheditor` global in the esbuild IIFE
// bundle (TS `export =` lowers to `module.exports =`, so the global carries
// exactly these property names — no __esModule marker, no .default nesting).
// Swift reads them via jsBirchExports.forProperty(...) — keep them stable.
import { Outline } from 'birch-outline/src/outline';
import { Item } from 'birch-outline/src/item';
import { Mutation } from 'birch-outline/src/mutation';
import { ItemPath } from 'birch-outline/src/item-path';
import { DateTime } from 'birch-outline/src/date-time';
import * as configurationOutlines from './configuration-outlines';
import { OutlineSidebar } from './outline-sidebar';
import { OutlineEditor } from './outline-editor';
import { ChoicePalette } from './choice-palette';
import { StyleSheet } from './style-sheet';
import Birch from './birch';
import { EditorAutomation } from './automation';

import taskPaperPluginInitFunction from './plugins/taskpaper';
import writeRoomPluginInitFunction from './plugins/writeroom';

export = {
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
  Automation: EditorAutomation,
  searchesConfigurationOutline: configurationOutlines.searches,
  tagsConfigurationOutline: configurationOutlines.tags,
  taskPaperPluginInitFunction,
  writeRoomPluginInitFunction
};
