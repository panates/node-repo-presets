import type { Linter } from 'eslint';

/**
 * Import checks (`import-x`) and import sorting. Reached as `configPatches.imports` of the main
 * entry point.
 */
declare const config: Linter.Config[];

export default config;
