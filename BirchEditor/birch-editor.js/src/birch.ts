import BirchOutline = require('birch-outline');
import { Preferences } from './preferences';
import { Commands } from './commands';

// The editor augments the outline package's Swift-facing export object with
// shared Preferences/Commands singletons and re-exports it as
// bircheditor.Birch. The runtime object is the very one the birchoutline
// global exposes; the one-time cast widens its type with the two properties
// added here.
const Birch = BirchOutline as typeof BirchOutline & {
  preferences: Preferences;
  commands: Commands;
};

Birch.preferences = new Preferences();
Birch.commands = new Commands();

export = Birch;
