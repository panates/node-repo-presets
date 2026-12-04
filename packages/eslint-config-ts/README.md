# @panates/eslint-config-ts

TypeScript rules for Panates' ESLint config, on top of [`@panates/eslint-config`](https://github.com/panates/node-repo-presets/tree/main/packages/eslint-config).

[![NPM Version][npm-image]][npm-url]
[![NPM Downloads][downloads-image]][downloads-url]
[![CI Tests][ci-test-image]][ci-test-url]
[![Test Coverage][coveralls-image]][coveralls-url]

For ESLint 10 flat config and TypeScript 6. React projects use [`@panates/eslint-config-react`](https://github.com/panates/node-repo-presets/tree/main/packages/eslint-config-react),
which builds on this package.

## Install

```bash
npm i -D eslint typescript typescript-eslint @panates/eslint-config-ts
```

Add the peer dependencies of [`@panates/eslint-config`](https://github.com/panates/node-repo-presets/tree/main/packages/eslint-config#install) too.

## Use

```js
// eslint.config.mjs
import panatesEslint from '@panates/eslint-config-ts';

export default [...panatesEslint.configs.node];
```

| Export                         | For                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------- |
| `configs.node`                 | Node.js projects, JavaScript and TypeScript                                              |
| `configs.browser`              | browser projects, JavaScript and TypeScript                                              |
| `configPatches.ts`             | the TypeScript rules alone, for `*.ts`, `*.tsx`, `*.mts` and `*.cts` files               |
| `configPatches.memberOrdering` | opt-in `@typescript-eslint/member-ordering`; it has no autofix, so it is not in a config |

## TSDoc

`tsdoc/syntax` reports doc comments that break the [TSDoc](https://tsdoc.org) syntax, as warnings. It checks
syntax only, not style or coverage. A `tsdoc.json` in the ESLint working directory defines extra tags.

The rule is a copy of the one in `eslint-plugin-tsdoc`, without that plugin's `@typescript-eslint/utils`
dependency, whose TypeScript peer stops below 6. Its id and messages are the plugin's, so
`eslint-disable` comments written for the plugin still apply.

## License

[MIT](https://github.com/panates/node-repo-presets/blob/main/LICENSE)

[npm-image]: https://img.shields.io/npm/v/@panates/eslint-config-ts
[npm-url]: https://www.npmjs.com/package/@panates/eslint-config-ts
[downloads-image]: https://img.shields.io/npm/dm/@panates/eslint-config-ts
[downloads-url]: https://www.npmjs.com/package/@panates/eslint-config-ts
[ci-test-image]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml/badge.svg
[ci-test-url]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml
[coveralls-image]: https://img.shields.io/coveralls/panates/node-repo-presets/main.svg
[coveralls-url]: https://coveralls.io/r/panates/node-repo-presets
