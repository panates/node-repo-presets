/**
 * ESLint flat configs for Panates TypeScript projects: the rules of `@panates/eslint-config` with
 * the TypeScript rules and the TSDoc syntax check on top.
 *
 * @example
 * ```js
 * // eslint.config.mjs
 * import panatesEslint from '@panates/eslint-config-ts';
 *
 * export default [...panatesEslint.configs.node];
 * ```
 *
 * @module \@panates/eslint-config-ts
 */
import type { Linter } from 'eslint';

/** The ready-made configs and the rule sets they are built from. */
declare const index: {
  /** Complete configs. Spread one into the array `eslint.config.mjs` exports. */
  configs: {
    /** For Node.js projects, JavaScript and TypeScript files. */
    node: Linter.Config[];
    /** For browser projects, JavaScript and TypeScript files. */
    browser: Linter.Config[];
  };
  /** Single rule sets, to add to a config of your own. */
  configPatches: {
    /** The TypeScript rules alone, for `*.ts`, `*.tsx`, `*.mts` and `*.cts` files. */
    ts: Linter.Config[];
    /**
     * `@typescript-eslint/member-ordering`, which orders the members of classes and interfaces.
     * No config includes it: the rule has no autofix, so turning it on in an existing project
     * reports every member out of order, and each one must be moved by hand.
     */
    memberOrdering: Linter.Config[];
  };
};
export default index;
