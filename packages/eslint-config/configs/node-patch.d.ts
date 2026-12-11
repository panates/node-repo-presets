import type { Linter } from 'eslint';

/**
 * Node.js rules, to add to a config of your own. Reached as `configPatches.node` of the main
 * entry point.
 */
declare const config: Linter.Config[];

export default config;
