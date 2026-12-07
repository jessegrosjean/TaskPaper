module.exports = {
  // Register tsx as the full loader (ESM + CJS hooks): it must own all .ts
  // loading, or Node's native type stripping intercepts spec files first and
  // its require(esm) path cannot link the ESM-syntax birch-outline modules.
  'node-option': ['import=tsx'],
  spec: 'test/**/*-spec.ts',
  recursive: true,
  reporter: 'nyan',
  ui: 'bdd',
};
