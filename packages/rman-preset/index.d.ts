/**
 * Panates' rman configuration for a TypeScript monorepo: build, test, lint, version and publish
 * settings, plus the `check`, `format` and `lint` commands. It also exports the helpers its build
 * uses, for a repository's own `.rmanrc`.
 *
 * @example
 * ```yaml
 * # .rmanrc.yml, at the repository root
 * extends: '@panates/rman-preset'
 * ```
 *
 * @module \@panates/rman-preset
 */
import './node/rmanrc.js';
import type { RmanNodeConfig } from 'rman';

export type { CopyFilesEntry, CopyFilesOptions } from './node/copy-files.js';
export { copyFiles } from './node/copy-files.js';
export type { StampFilesEntry, StampFilesOptions } from './node/stamp-files.js';
export { stampFiles } from './node/stamp-files.js';

/** The preset. A repository names it in `extends` rather than importing it. */
declare const config: RmanNodeConfig;
export default config;
