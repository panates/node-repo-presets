/**
 * The Panates rules for `*.js`, `*.cjs` and `*.jsx` files, with no environment globals. The same
 * array as `configs.base` of the main entry point.
 *
 * @example
 * ```js
 * // eslint.config.mjs
 * import config from '@panates/eslint-config/base';
 *
 * export default [...config];
 * ```
 *
 * @module \@panates/eslint-config/base
 */
import type { Linter } from 'eslint';

/** The config: an array of flat config objects, to spread into `eslint.config.mjs`. */
declare const config: Linter.Config[];

export default config;
