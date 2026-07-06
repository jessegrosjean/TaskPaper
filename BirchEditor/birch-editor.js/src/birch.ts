// @ts-nocheck
const BirchOutline = require('birch-outline');
const Preferences = require('./preferences');
const Commands = require('./commands');

BirchOutline.preferences = new Preferences;
BirchOutline.commands = new Commands;

module.exports = BirchOutline;