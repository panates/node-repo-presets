/**
 * The scripts of a Cargo package: lint, format, build and clean.
 *
 * rman's Cargo platform reads `Cargo.toml` and writes its version, and adds no scripts. Without
 * this block each Rust workspace writes the same four `run.<script>` lines in its own `.rmanrc`.
 *
 * Reached only by a package rman's Cargo platform claimed. A repository loads that platform itself
 * with `extends: ['@panates/rman-preset', 'rman:cargo']`. Without `rman:cargo` no package is a
 * Cargo package, and this block does nothing.
 *
 * @type {import('rman').RmanConfig}
 */
/* **The preset does not extend `rman:cargo` itself.** Loading a platform changes which technology
 * claims a directory, so every Node repository that happens to hold a `Cargo.toml` would start
 * reading it as a Rust package. A repository that has Rust asks for it. */
export default {
  '[platform:cargo]': {
    run: {
      /* **Three checks, and `cargo doc` is the one people leave out.** rustdoc's own lints (a broken
       * intra-doc link, a bare URL) run only when the docs are built, so clippy never reports them.
       * Measured on `panates/postgrejs`: three such warnings had piled up before its lint built the
       * docs.
       *
       * `-D warnings` turns every warning into a failure, so CI cannot pass with one. The lint
       * levels themselves (`[workspace.lints]`) are not here: Cargo cannot inherit them from another
       * repository, so they belong in each repository's `Cargo.toml`.
       *
       * `--locked` fails when `Cargo.lock` is missing or out of date, so CI checks the dependency
       * versions that were committed. A library-only crate commits its `Cargo.lock` too, as Cargo
       * now advises, or overrides this script. */
      lint:
        'cargo clippy --all-targets --locked -- -D warnings && cargo fmt --all --check && ' +
        'RUSTDOCFLAGS="-D warnings" cargo doc --no-deps --locked',
      format: 'cargo fmt --all',
      build: 'cargo build --release --locked',
      clean: 'cargo clean',
    },
  },
};
