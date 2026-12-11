[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / [@panates/rman-preset](../README.md) / copyFiles

# copyFiles()

```ts
function copyFiles(entries, options): void;
```

Copies files or directories into `options.into`.

A string entry is `<sources> [> <destination>]`: one or more sources separated by commas, each
a path or a glob. A destination ending in `/` is a directory. Without the `/` the destination is
a file path, so a single source can be renamed.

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

readonly (`string` \| [`CopyFilesEntry`](../interfaces/CopyFilesEntry.md))[]

</td>
<td>

What to copy: strings in the form above, or [CopyFilesEntry](../interfaces/CopyFilesEntry.md) objects.

</td>
</tr>
<tr>
<td>

`options`

</td>
<td>

[`CopyFilesOptions`](../interfaces/CopyFilesOptions.md)

</td>
<td>

The destination directory and the directories sources are resolved against.

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Throws

When an entry matches several paths but names a single-file destination, or when two
  matches would land at the same path.

## Example

```js
import { copyFiles } from '@panates/rman-preset';

copyFiles(['README.md, LICENSE', 'docs > doc/', { from: 'assets', to: 'static' }], {
  into: 'build',
  lookIn: [packageDir, repositoryDir],
});
```
