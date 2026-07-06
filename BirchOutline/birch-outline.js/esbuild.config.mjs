import esbuild from 'esbuild';

// Bundles src/index.ts into min/birchoutline.js as an IIFE that defines the
// `birchoutline` global loaded into JavaScriptCore by BirchScriptContext.
// platform: 'browser' makes any unresolved Node builtin a loud build error
// (the bundle must be self-contained for JSC). Unminified on purpose: the
// shipped bundle has always been readable, which keeps crash logs useful.
const options = {
  entryPoints: { birchoutline: 'src/index.ts' },
  bundle: true,
  format: 'iife',
  globalName: 'birchoutline',
  target: 'es2020',
  platform: 'browser',
  sourcemap: true,
  minify: false,
  outdir: 'min',
  define: { 'process.env.NODE_ENV': '"production"' },
  inject: ['./esbuild.process-shim.mjs'],
  logLevel: 'info',
};

if (process.argv.includes('--watch')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
