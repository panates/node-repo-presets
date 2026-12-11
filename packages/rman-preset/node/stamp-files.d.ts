/**
 * An entry that names the identifier holding the version, for a file where it is not spelled
 * `version`: `VERSION`, `Version`, `appVersion`.
 */
export interface StampFilesEntry {
  /** Path relative to `into`. */
  file: string;
  /** The identifier to rewrite. Defaults to `version`. */
  constant?: string;
}

/** The build directory {@link stampFiles} works in, and the version it writes. */
export interface StampFilesOptions {
  /** The build directory the paths are relative to. */
  into: string;
  /** The version to write, usually the one in the package's `package.json`. */
  version: string;
}

/**
 * Rewrites the version constant in files of a build directory, such as
 * `export const version = '0.0.0'` in `build/constants.js`.
 *
 * A missing file, or one with no version constant, is skipped without an error.
 *
 * @param entries - The files to stamp: paths relative to `options.into`, or
 *   {@link StampFilesEntry} objects that name the constant.
 * @param options - The build directory and the version to write.
 * @returns The absolute paths of the files it changed.
 *
 * @example
 * ```js
 * import { stampFiles } from '@panates/rman-preset';
 *
 * stampFiles(['constants.js', { file: 'cli.js', constant: 'VERSION' }], { into: 'build', version: '1.2.3' });
 * ```
 */
/* Silent on purpose, unlike `.rmanrc "version.stamp"`, which fails on a file it cannot rewrite:
 * there the repository named a source file it expects to be stamped, and silence would ship a stale
 * constant. Here the output is derived, and a build must not fail over a convention the package
 * never adopted. */
export function stampFiles(entries: readonly (string | StampFilesEntry)[], options: StampFilesOptions): string[];
