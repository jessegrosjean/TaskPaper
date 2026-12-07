import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'min/**',
      'node_modules/**',
      'src/shortid/**',
      'src/date-time-parser.js',
      'src/item-path-parser.js',
      'esbuild.config.mjs',
      'esbuild.process-shim.mjs',
      '.mocharc.cjs',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { ecmaVersion: 2022, sourceType: 'module' },
    rules: {
      // `== null` / `!= null` are the intentional null-or-undefined idiom
      // preserved from the CoffeeScript conversion.
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'no-var': 'error',
      'prefer-const': ['error', { destructuring: 'all' }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      // Forbids require() calls; the `import x = require()` form used by the
      // CJS-shaped index.ts stays allowed.
      '@typescript-eslint/no-require-imports': ['error', { allowAsImport: true }],
    },
  },
);
