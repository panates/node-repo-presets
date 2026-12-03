# @panates/prettier-config

The shared [prettier](https://prettier.io) options for Panates repositories.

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
