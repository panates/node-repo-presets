# Packages publish in place

## Decision

Every package in this repository is plain ESM JavaScript with hand-written `.d.ts` files, and is published from its own folder as it is in git:

- no `src/`, no build step and no `build/` folder,
- no `"private": true` in the source `package.json`,
- `.rmanrc.yml` does not extend `@panates/rman-preset`,
- the root `build` script is only an echo, and CI lints with `pnpm run qc`, not `rman lint`.

## Why

The packages are configuration: ESLint flat configs, Prettier options, `tsconfig` files, an rman preset and TypeDoc options. Their consumers load them as they are, at the paths the `exports` maps name (`@panates/tsconfig/node.json`, `@panates/typedoc-config/typedoc.json`), so there is nothing to compile, and a build would only copy files.

`@panates/rman-preset` is built for the opposite layout: its `build` compiles `src/` into `build/`, sets `private: true` on the source manifest and publishes from `build/`. Extending it here would ask for a `src/` the packages do not have. It is also one of the packages of this repository, so the repository would depend on its own published preset to release it.

## Measurements

- **The default `rman build` fails here.** No package declares a `build` script, and rman 2 does not count a script that only the root declares. So `rman build` stops with `No package defines a "build" script.`. It failed this repository's first release on `node-release.yaml@v3`, after the Version step had already bumped and pushed. `release.yml` now passes `build_script: 'pnpm run build'`, which runs the root echo.
- **The repository check.** The company check (`repo-check.mjs`, profile `rman`) gives 56 passed and 12 failed. Of the 12, 10 are the build layout rules, which fail here by design:
  - `distribution.private-source`
  - `skeleton.rman-preset`
  - `skeleton.root-scripts`
  - `skeleton.root-files` (`tsconfig-build.json`)
  - `template.rmanrc-yml`
  - `template.package-json` (`scripts.build`)
  - `template.tsconfig-build-json`
  - `template.github-workflows-test-yml` (`rman lint`)
  - `template.packages-name-package-json`, `-tsconfig-json` and `-tsconfig-build-json`

## Dropped

- **Moving the sources into `src/` and building with the preset.** The build would copy JavaScript and JSON one to one. In exchange, each package would have to be tested and linted in two places, its source and its build, and the `exports` paths consumers use today would have to keep working from `build/`.
- **`rman run qc` and `rman build` with root scripts.** rman 2 ignores scripts that only the root declares, so both fail. The root scripts run through `pnpm run` instead.
