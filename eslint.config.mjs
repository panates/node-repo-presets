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
];
