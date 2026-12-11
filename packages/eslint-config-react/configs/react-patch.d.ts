import type { Linter } from 'eslint';

/**
 * The React and React hooks rules alone. Reached as `configPatches.react` of the main entry point.
 */
declare const config: Linter.Config[];

export default config;
