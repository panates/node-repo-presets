[**node-repo-presets**](../../README.md)

***

[node-repo-presets](../../README.md) / @panates/prettier-config

# @panates/prettier-config

The shared Prettier options for Panates repositories.

## Examples

```json
// .prettierrc
"@panates/prettier-config"
```

To change an option for one repository, extend the options in `prettier.config.js`:
```js
import panates from '@panates/prettier-config';

export default { ...panates, printWidth: 100 };
```

## Variables

- [default](variables/default.md)
