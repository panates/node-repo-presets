# @panates/prettier-config

The shared [prettier](https://prettier.io) options for Panates repositories.

[![NPM Version][npm-image]][npm-url]
[![NPM Downloads][downloads-image]][downloads-url]
[![CI Tests][ci-test-image]][ci-test-url]
[![Test Coverage][coveralls-image]][coveralls-url]

## Install

```sh
npm install --save-dev prettier @panates/prettier-config
```

## Use

Name the package in the repository's `.prettierrc`:

```json
"@panates/prettier-config"
```

To change an option for one repository, extend it in `prettier.config.js` instead:

```js
import panates from '@panates/prettier-config';

export default { ...panates, printWidth: 100 };
```

## Options

| Option          | Value     |
| --------------- | --------- |
| `singleQuote`   | `true`    |
| `arrowParens`   | `"avoid"` |
| `trailingComma` | `"all"`   |

Every other option is prettier's default.

[npm-image]: https://img.shields.io/npm/v/@panates/prettier-config
[npm-url]: https://www.npmjs.com/package/@panates/prettier-config
[downloads-image]: https://img.shields.io/npm/dm/@panates/prettier-config
[downloads-url]: https://www.npmjs.com/package/@panates/prettier-config
[ci-test-image]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml/badge.svg
[ci-test-url]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml
[coveralls-image]: https://img.shields.io/coveralls/panates/node-repo-presets/main.svg
[coveralls-url]: https://coveralls.io/r/panates/node-repo-presets
