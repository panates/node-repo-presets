# @panates/eslint-config

ESLint flat config for Panates JavaScript projects, with Prettier formatting checked inside ESLint.

[![NPM Version][npm-image]][npm-url]
[![NPM Downloads][downloads-image]][downloads-url]
[![CI Tests][ci-test-image]][ci-test-url]
[![Test Coverage][coveralls-image]][coveralls-url]

For TypeScript use [`@panates/eslint-config-ts`](https://github.com/panates/node-repo-presets/tree/main/packages/eslint-config-ts),
which builds on this package. It needs ESLint 10.

## Install

```bash
npm i -D eslint @eslint/js @panates/eslint-config eslint-config-prettier eslint-plugin-import-x \
  eslint-plugin-prettier eslint-plugin-security eslint-plugin-simple-import-sort globals prettier
```

## Use

```js
// eslint.config.mjs
import panatesEslint from '@panates/eslint-config';

export default [...panatesEslint.configs.node];
```

| Export                  | For                                           |
| ----------------------- | --------------------------------------------- |
| `configs.node`          | Node.js projects                              |
| `configs.browser`       | browser projects                              |
| `configs.base`          | the rules alone, with no environment          |
| `configPatches.node`    | Node.js rules, to add to a config of your own |
| `configPatches.browser` | browser rules                                 |
| `configPatches.es6`     | ES2015 and later syntax rules                 |
| `configPatches.imports` | import checks (`import-x`) and import sorting |

The rules of `configs.base` match `*.js`, `*.cjs` and `*.jsx` files. Formatting comes from the
project's own Prettier config, for example [`@panates/prettier-config`](https://github.com/panates/node-repo-presets/tree/main/packages/prettier-config).

## License

[MIT](https://github.com/panates/node-repo-presets/blob/main/LICENSE)

[npm-image]: https://img.shields.io/npm/v/@panates/eslint-config
[npm-url]: https://www.npmjs.com/package/@panates/eslint-config
[downloads-image]: https://img.shields.io/npm/dm/@panates/eslint-config
[downloads-url]: https://www.npmjs.com/package/@panates/eslint-config
[ci-test-image]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml/badge.svg
[ci-test-url]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml
[coveralls-image]: https://img.shields.io/coveralls/panates/node-repo-presets/main.svg
[coveralls-url]: https://coveralls.io/r/panates/node-repo-presets
