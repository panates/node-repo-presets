/**
 * The config for a Next.js application: the React config, Next's own rules at the
 * `core-web-vitals` level that `create-next-app` sets up, and no linting of `.next`. Needs
 * `@next/eslint-plugin-next`.
 *
 * @example
 * ```js
 * // eslint.config.mjs
 * import next from '@panates/eslint-config-react/next';
 *
 * export default [...next];
 * ```
 *
 * @module \@panates/eslint-config-react/next
 */
import type { Linter } from 'eslint';

/** The config: an array of flat config objects, to spread into `eslint.config.mjs`. */
declare const config: Linter.Config[];

/**
 * Returns Next's `core-web-vitals` config in flat form, from `@next/eslint-plugin-next` 15 or 16.
 *
 * @param plugin - The default export of `@next/eslint-plugin-next`.
 * @returns The flat config object.
 */
/* 16 ships `configs` flat; 15 ships `configs` in the eslintrc shape and the flat ones under
 * `flatConfig`. */
export declare function coreWebVitals(plugin: {
  configs: Record<string, unknown>;
  flatConfig?: Record<string, unknown>;
}): Linter.Config;

export default config;
