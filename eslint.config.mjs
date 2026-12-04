// The configs are this repository's own workspace packages, not dependencies of the root.
// eslint-disable-next-line import-x/no-extraneous-dependencies
import panatesEslint from '@panates/eslint-config-ts';
// eslint-disable-next-line import-x/no-extraneous-dependencies
import globals from 'globals';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: ['node_modules/**/*', 'packages/*/node_modules/**/*', 'packages/*/build/**/*'],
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
];
