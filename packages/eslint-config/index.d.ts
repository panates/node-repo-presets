/**
 * ESLint flat configs for Panates JavaScript projects, with Prettier formatting checked inside
 * ESLint.
 *
 * @example
 * ```js
 * // eslint.config.mjs
 * import panatesEslint from '@panates/eslint-config';
 *
 * export default [...panatesEslint.configs.node];
 * ```
 *
 * @module \@panates/eslint-config
 */
import type { Linter } from 'eslint';

/** The ready-made configs and the rule sets they are built from. */
declare const index: {
  /** Complete configs. Spread one into the array `eslint.config.mjs` exports. */
  configs: {
    /** The rules alone, for `*.js`, `*.cjs` and `*.jsx` files, with no environment globals. */
    base: Linter.Config[];
    /** `base` with the Node.js globals and rules: for Node.js projects. */
    node: Linter.Config[];
    /** `base` with the browser globals and rules: for browser projects. */
    browser: Linter.Config[];
  };
  /** Single rule sets, to add to a config of your own. */
  configPatches: {
    /** Browser rules. */
    browser: Linter.Config[];
    /** Rules for ES2015 and later syntax. */
    es6: Linter.Config[];
    /** Import checks (`import-x`) and import sorting. */
    imports: Linter.Config[];
    /** Node.js rules. */
    node: Linter.Config[];
  };
};
export default index;
