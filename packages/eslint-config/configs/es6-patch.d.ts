import type { Linter } from 'eslint';

/**
 * Rules for ES2015 and later syntax. Reached as `configPatches.es6` of the main entry point.
 */
declare const config: Linter.Config[];

export default config;
