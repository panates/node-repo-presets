/**
 * An entry that names its source and destination explicitly, for a path the string form cannot
 * express: one containing `,` or `>`, or a directory copied under a different name.
 */
export interface CopyFilesEntry {
  /** Source path, resolved against each of `lookIn` in order. A directory is copied recursively. */
  from: string;
  /** Destination, relative to `into`. Defaults to the basename of `from`. */
  to?: string;
}

/** Where {@link copyFiles} copies to, and where it looks for the sources. */
export interface CopyFilesOptions {
  /** Directory everything lands in. */
  into: string;
  /** Directories a source is resolved against, in order. Defaults to `[process.cwd()]`. */
  lookIn?: string | readonly string[];
}

/**
 * Copies files or directories into `options.into`.
 *
 * A string entry is `<sources> [> <destination>]`: one or more sources separated by commas, each
 * a path or a glob. A destination ending in `/` is a directory. Without the `/` the destination is
 * a file path, so a single source can be renamed.
 *
 * @param entries - What to copy: strings in the form above, or {@link CopyFilesEntry} objects.
 * @param options - The destination directory and the directories sources are resolved against.
 * @throws When an entry matches several paths but names a single-file destination, or when two
 *   matches would land at the same path.
 *
 * @example
 * ```js
 * import { copyFiles } from '@panates/rman-preset';
 *
 * copyFiles(['README.md, LICENSE', 'docs > doc/', { from: 'assets', to: 'static' }], {
 *   into: 'build',
 *   lookIn: [packageDir, repositoryDir],
 * });
 * ```
 */
export function copyFiles(entries: readonly (string | CopyFilesEntry)[], options: CopyFilesOptions): void;
