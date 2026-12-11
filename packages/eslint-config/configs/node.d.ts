/**
 * The Panates config for Node.js projects: the base rules with the Node.js globals and rules. The
 * same array as `configs.node` of the main entry point.
 *
 * @example
 * ```js
 * // eslint.config.mjs
 * import config from '@panates/eslint-config/node';
 *
 * export default [...config];
 * ```
 *
 * @module \@panates/eslint-config/node
 */
import type { Linter } from 'eslint';

/** The config: an array of flat config objects, to spread into `eslint.config.mjs`. */
declare const config: Linter.Config[];

export default config;
