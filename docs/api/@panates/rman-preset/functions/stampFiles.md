[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / [@panates/rman-preset](../README.md) / stampFiles

# stampFiles()

```ts
function stampFiles(entries, options): string[];
```

Rewrites the version constant in files of a build directory, such as
`export const version = '0.0.0'` in `build/constants.js`.

A missing file, or one with no version constant, is skipped without an error.

## Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`entries`

</td>
<td>

readonly (`string` \| [`StampFilesEntry`](../interfaces/StampFilesEntry.md))[]

</td>
<td>

The files to stamp: paths relative to `options.into`, or
  [StampFilesEntry](../interfaces/StampFilesEntry.md) objects that name the constant.

</td>
</tr>
<tr>
<td>

`options`

</td>
<td>

[`StampFilesOptions`](../interfaces/StampFilesOptions.md)

</td>
<td>

The build directory and the version to write.

</td>
</tr>
</tbody>
</table>

## Returns

`string`[]

The absolute paths of the files it changed.

## Example

```js
import { stampFiles } from '@panates/rman-preset';

stampFiles(['constants.js', { file: 'cli.js', constant: 'VERSION' }], { into: 'build', version: '1.2.3' });
```
