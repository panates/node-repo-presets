import panatesEslint from '@panates/eslint-config-ts';
import globals from 'globals';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: ['node_modules/**/*', 'packages/*/node_modules/**/*', 'packages/*/build/**/*', 'coverage/**/*'],
  },
  ...panatesEslint.configs.node,
  {
    languageOptions: {
      globals: {
        ...globals.mocha,
      },
    },
    rules: {
      'import-x/extensions': 'off',
    },
  },
  {
    // The specs run from the root: their tools (mocha, expect, eslint) are root dev dependencies.
    files: ['packages/*/test/**'],
    rules: {
      'import-x/no-extraneous-dependencies': ['error', { packageDir: import.meta.dirname }],
    },
  },
  {
    // import-x looks for the resolver named `node` at `<package dir>/node` as a last resort, and in
    // this package that is the `node.json` preset. The long name finds nothing on disk either and
    // falls back to the same built-in Node.js resolver.
    files: ['packages/tsconfig/**'],
    settings: {
      'import-x/resolver': { 'eslint-import-resolver-node': {} },
    },
  },
];
