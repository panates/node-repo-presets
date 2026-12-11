import type { Linter } from 'eslint';

/**
 * The TypeScript rules and the TSDoc syntax check, for `*.ts`, `*.tsx`, `*.mts` and `*.cts`
 * files. Reached as `configPatches.ts` of the main entry point.
 */
declare const config: Linter.Config[];

export default config;
