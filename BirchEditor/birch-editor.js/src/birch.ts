// @ts-nocheck
import BirchOutline = require('birch-outline');
import { Preferences } from './preferences';
import { Commands } from './commands';

BirchOutline.preferences = new Preferences;
BirchOutline.commands = new Commands;

export = BirchOutline;