[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / [@panates/typedoc-config](../README.md) / typedocOptions

# typedocOptions()

```ts
function typedocOptions(options?): TypedocOptionsInput;
```

Returns the options for docusaurus-plugin-typedoc: the Panates defaults, the member order plugin
with its `panates` router and Docusaurus sidebar frontmatter, and the repository's own options.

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

`options?`

</td>
<td>

[`TypedocOptionsInput`](../type-aliases/TypedocOptionsInput.md)

</td>
<td>

The repository's own options, usually `entryPoints` and `tsconfig`. `out`
  defaults to `./docs/reference`, the folder `docusaurus.css` styles. Any other key overrides the
  default of the same name, and a `plugin` list is added after the member order plugin.

</td>
</tr>
</tbody>
</table>

## Returns

[`TypedocOptionsInput`](../type-aliases/TypedocOptionsInput.md)

The options to pass to the plugin.

## Example

```ts
// docusaurus.config.ts
import { typedocOptions } from '@panates/typedoc-config';

export default {
  plugins: [['docusaurus-plugin-typedoc', typedocOptions({ entryPoints: ['./src/index.ts'], tsconfig: './tsconfig.json' })]],
};
```
