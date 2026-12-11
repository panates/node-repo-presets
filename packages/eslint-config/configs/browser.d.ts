/**
 * The Panates config for browser projects: the base rules with the browser globals and rules. The
 * same array as `configs.browser` of the main entry point.
 *
 * @example
 * ```js
 * // eslint.config.mjs
 * import config from '@panates/eslint-config/browser';
 *
 * export default [...config];
 * ```
 *
 * @module \@panates/eslint-config/browser
 */
import type { Linter } from 'eslint';

/** The config: an array of flat config objects, to spread into `eslint.config.mjs`. */
declare const config: Linter.Config[];

export default config;
