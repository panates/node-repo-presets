import type { Linter } from 'eslint';

/**
 * Browser rules, to add to a config of your own. Reached as `configPatches.browser` of the main
 * entry point.
 */
declare const config: Linter.Config[];

export default config;
