import esbuild from 'esbuild';

// Bundles src/index.ts (inlining birch-outline through the file: link) into
// min/bircheditor.js as an IIFE that defines the `bircheditor` global loaded
// into JavaScriptCore by the app's BirchScriptContext. platform: 'browser'
// makes any unresolved Node builtin a loud build error. Unminified on
// purpose: the shipped bundle has always been readable, which keeps crash
// logs useful.
const options = {
  entryPoints: { bircheditor: 'src/index.ts' },
  bundle: true,
  format: 'iife',
  globalName: 'bircheditor',
  target: 'es2020',
  platform: 'browser',
  sourcemap: true,
  minify: false,
  outdir: 'min',
  define: { 'process.env.NODE_ENV': '"production"' },
  inject: ['./esbuild.process-shim.mjs'],
  // less 2.7.1 internals require Node's path; webpack 1 shimmed this
  // automatically, esbuild needs it spelled out.
  alias: { path: 'path-browserify' },
  logLevel: 'info',
};

if (process.argv.includes('--watch')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
