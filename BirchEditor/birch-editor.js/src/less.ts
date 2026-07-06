// @ts-nocheck

// Lots of extra ()'s in file because otherwise donna.generateMetadata fails on this file

// Doesnt work to require less directly... get browser stuff and won't run in
// JavaScriptCore. But requring these things manually seems to work well. I've
// commented out all the requires that I can while still keeping it working.
import Environment = require('less/lib/less/environment/environment');
import createFunctions = require('less/lib/less/functions');
import createParseTree = require('less/lib/less/parse-tree');
import createImportManager = require('less/lib/less/import-manager');
import createRender = require('less/lib/less/render');
import createParse = require('less/lib/less/parse');

const fileManagers = [];
const SourceMapBuilder = null;

// (The original passed the not-yet-assigned `environment` local as the first
// constructor argument, i.e. undefined.)
const environment = new Environment(undefined, fileManagers);
const ParseTree = createParseTree(SourceMapBuilder);
const ImportManager = createImportManager(environment);

// This must stay ONE exported object (export =, not named exports): less's
// render() calls this.parse() internally, so render/parse must be invoked as
// members of the same object. Named exports let esbuild rewrite member calls
// into direct references, dropping `this` (found the hard way in the jsc
// smoke test).
export = {
  version: [2, 7, 1],
  //data: require('less/lib/less/data'),
  //tree: require('less/lib/less/tree'),
  Environment,
  //AbstractFileManager: require("less/lib/less/environment/abstract-file-manager"),
  environment,
  //visitors: require('less/lib/less/visitors'),
  //Parser: require('less/lib/less/parser/parser'),
  functions: createFunctions(environment),
  //contexts: require("less/lib/less/contexts"),
  //SourceMapOutput: (SourceMapOutput = require('less/lib/less/source-map-output')(environment)),
  //SourceMapBuilder: (SourceMapBuilder = require('less/lib/less/source-map-builder')(SourceMapOutput, environment)),
  ParseTree,
  ImportManager,
  render: createRender(environment, ParseTree, ImportManager),
  parse: createParse(environment, ParseTree, ImportManager)
};
//LessError: require('less/lib/less/less-error'),
//transformTree: require('less/lib/less/transform-tree'),
//utils: require('less/lib/less/utils'),
//PluginManager: require('less/lib/less/plugin-manager'),
//logger: require('less/lib/less/logger')
