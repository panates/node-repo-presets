/**
 * The shared Prettier options for Panates repositories.
 *
 * @example
 * ```json
 * // .prettierrc
 * "@panates/prettier-config"
 * ```
 *
 * @example
 * To change an option for one repository, extend the options in `prettier.config.js`:
 * ```js
 * import panates from '@panates/prettier-config';
 *
 * export default { ...panates, printWidth: 100 };
 * ```
 *
 * @module \@panates/prettier-config
 */
import type { Config } from 'prettier';

/** The options: single quotes, no parentheses around a lone arrow parameter, trailing commas. */
declare const config: Config;
export default config;
