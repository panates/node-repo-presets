/**
 * The config for a React application built with Vite: the React config,
 * `react-refresh/only-export-components` for `*.tsx` and `*.jsx` files, and no linting of `dist`
 * and `coverage`. Needs `eslint-plugin-react-refresh`.
 *
 * @example
 * ```js
 * // eslint.config.mjs
 * import config from '@panates/eslint-config-react/vite';
 *
 * export default [...config];
 * ```
 *
 * @module \@panates/eslint-config-react/vite
 */
import type { Linter } from 'eslint';

/** The config: an array of flat config objects, to spread into `eslint.config.mjs`. */
declare const config: Linter.Config[];

export default config;
