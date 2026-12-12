# @panates/tsconfig

Shared `tsconfig` presets for Panates TypeScript projects.

[![NPM Version][npm-image]][npm-url]
[![NPM Downloads][downloads-image]][downloads-url]
[![CI Tests][ci-test-image]][ci-test-url]
[![Test Coverage][coveralls-image]][coveralls-url]

## Install

```bash
npm i -D typescript @panates/tsconfig
```

## Use

Extend a preset by its file name:

```json
{
  "extends": "@panates/tsconfig/node.json"
}
```

| File         | What it sets                                                                                              |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| `base.json`  | strict checks, `esnext` target and modules, `bundler` resolution, `verbatimModuleSyntax`, no emit         |
| `node.json`  | `base.json` with `nodenext` modules and resolution and the Node.js types                                  |
| `react.json` | `base.json` with `react-jsx`, the DOM types and JSON imports, for a React library or app a bundler builds |
| `build.json` | the emit options for a build: declarations, no source maps; combine it with `base.json` or `node.json`    |

Use `react.json` for a React package built by tsup, Vite or Next.js: it keeps the `bundler` resolution and the no-emit setting of `base.json`. Next.js sets `jsx` itself when it starts.

A build config extends both, for example `"extends": ["@panates/tsconfig/node.json", "@panates/tsconfig/build.json"]`.

## License

[MIT](https://github.com/panates/node-repo-presets/blob/main/LICENSE)

[npm-image]: https://img.shields.io/npm/v/@panates/tsconfig
[npm-url]: https://www.npmjs.com/package/@panates/tsconfig
[downloads-image]: https://img.shields.io/npm/dm/@panates/tsconfig
[downloads-url]: https://www.npmjs.com/package/@panates/tsconfig
[ci-test-image]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml/badge.svg
[ci-test-url]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml
[coveralls-image]: https://img.shields.io/coveralls/panates/node-repo-presets/main.svg
[coveralls-url]: https://coveralls.io/r/panates/node-repo-presets
