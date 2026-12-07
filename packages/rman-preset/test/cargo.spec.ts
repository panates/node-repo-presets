import { expect } from 'expect';
import type { Package } from 'rman';
import { cleanupFixtures, repositoryFor } from './_fixture.js';

const LINT =
  'cargo clippy --all-targets --locked -- -D warnings && cargo fmt --all --check && ' +
  'RUSTDOCFLAGS="-D warnings" cargo doc --no-deps --locked';

/** A Cargo workspace is one rman package, with its version in `[workspace.package]`. */
const WORKSPACE_TOML = '[workspace]\nmembers = []\n\n[workspace.package]\nversion = "1.0.0"\n';
const CRATE_TOML = '[package]\nname = "solo"\nversion = "1.0.0"\nedition = "2021"\n';

/** The shape `panates/postgrejs` has: a pnpm repository with a Rust workspace in `gateway/`. */
const MIXED_RMANRC = "extends: ['@panates/rman-preset', 'rman:node', 'rman:cargo']\npackages: [gateway]\n";
const RUST_RMANRC = "extends: ['@panates/rman-preset', 'rman:cargo']\n";

function scripts(pkg: Package | undefined): Record<string, unknown> | undefined {
  return pkg?.config.run as Record<string, unknown> | undefined;
}

describe('@panates/rman-preset: the scripts of a Cargo package', () => {
  after(cleanupFixtures);

  it('gives a Cargo package lint, format, build and clean', async () => {
    const repo = await repositoryFor({ rmanrc: MIXED_RMANRC, files: { 'gateway/Cargo.toml': WORKSPACE_TOML } });
    const gateway = repo.getPackage('gateway');
    expect(gateway?.platform.name).toBe('cargo');
    expect(scripts(gateway)).toEqual({
      lint: LINT,
      format: 'cargo fmt --all',
      build: 'cargo build --release --locked',
      clean: 'cargo clean',
    });
  });

  it('leaves the npm packages and the root alone', async () => {
    const repo = await repositoryFor({ rmanrc: MIXED_RMANRC, files: { 'gateway/Cargo.toml': WORKSPACE_TOML } });
    for (const pkg of [repo.getPackage('pkg-a'), repo.rootPackage]) {
      expect(scripts(pkg)?.lint).toBeUndefined();
      expect(scripts(pkg)?.format).toBeUndefined();
    }
    const build = scripts(repo.getPackage('pkg-a'))?.build as { exec?: unknown } | undefined;
    expect(typeof build?.exec).toBe('function');
  });

  it("gives nothing when the repository does not load rman's Cargo platform", async () => {
    const repo = await repositoryFor({ files: { 'packages/pkg-a/Cargo.toml': CRATE_TOML } });
    expect(repo.getPackage('pkg-a')?.platform.name).toBe('node');
    expect(scripts(repo.getPackage('pkg-a'))?.lint).toBeUndefined();
  });

  /**
   * **The package's own directory wins**, because a level closer to the package beats everything
   * above it - the preset arrives at the root. This is how `panates/postgrejs` keeps a script of
   * its own in `gateway/.rmanrc.yml`.
   */
  it("lets the package's own .rmanrc replace one script and keep the rest", async () => {
    const repo = await repositoryFor({
      rmanrc: MIXED_RMANRC,
      files: { 'gateway/Cargo.toml': WORKSPACE_TOML, 'gateway/.rmanrc.yml': 'run:\n  lint: cargo clippy\n' },
    });
    expect(scripts(repo.getPackage('gateway'))).toMatchObject({ lint: 'cargo clippy', format: 'cargo fmt --all' });
  });

  describe('in a Rust repository with no package.json', () => {
    it('reaches the root crate', async () => {
      const repo = await repositoryFor({ noNodeRoot: true, rmanrc: RUST_RMANRC, files: { 'Cargo.toml': CRATE_TOML } });
      expect(repo.rootPackage.platform.name).toBe('cargo');
      expect(scripts(repo.rootPackage)?.lint).toBe(LINT);
    });

    /**
     * **The trap the README warns about, pinned.** At the root, the preset arrives through
     * `extends` at the same level as the repository's own keys, and an unmarked key there is the
     * floor under every selector block - the preset's `"[platform:cargo]"` included.
     */
    it('takes an override written under "[platform:cargo]", and not an unmarked one', async () => {
      const unmarked = await repositoryFor({
        noNodeRoot: true,
        rmanrc: `${RUST_RMANRC}run:\n  lint: cargo clippy\n`,
        files: { 'Cargo.toml': CRATE_TOML },
      });
      expect(scripts(unmarked.rootPackage)?.lint).toBe(LINT);

      const selected = await repositoryFor({
        noNodeRoot: true,
        rmanrc: `${RUST_RMANRC}'[platform:cargo]':\n  run:\n    lint: cargo clippy\n`,
        files: { 'Cargo.toml': CRATE_TOML },
      });
      expect(scripts(selected.rootPackage)?.lint).toBe('cargo clippy');
    });
  });
});
