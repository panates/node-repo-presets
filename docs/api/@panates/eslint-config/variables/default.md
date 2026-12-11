[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / [@panates/eslint-config](../README.md) / default

# default

```ts
const default: object;
```

The ready-made configs and the rule sets they are built from.

## Type Declaration

<table>
<thead>
<tr>
<th align="left">Name</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-configpatches"></a> `configPatches`

</td>
<td>

`object`

</td>
<td>

Single rule sets, to add to a config of your own.

</td>
</tr>
<tr>
<td>

`configPatches.browser`

</td>
<td>

`Linter.Config`[]

</td>
<td>

Browser rules.

</td>
</tr>
<tr>
<td>

`configPatches.es6`

</td>
<td>

`Linter.Config`[]

</td>
<td>

Rules for ES2015 and later syntax.

</td>
</tr>
<tr>
<td>

`configPatches.imports`

</td>
<td>

`Linter.Config`[]

</td>
<td>

Import checks (`import-x`) and import sorting.

</td>
</tr>
<tr>
<td>

`configPatches.node`

</td>
<td>

`Linter.Config`[]

</td>
<td>

Node.js rules.

</td>
</tr>
<tr>
<td>

<a id="property-configs"></a> `configs`

</td>
<td>

`object`

</td>
<td>

Complete configs. Spread one into the array `eslint.config.mjs` exports.

</td>
</tr>
<tr>
<td>

`configs.base`

</td>
<td>

`Linter.Config`[]

</td>
<td>

The rules alone, for `*.js`, `*.cjs` and `*.jsx` files, with no environment globals.

</td>
</tr>
<tr>
<td>

`configs.browser`

</td>
<td>

`Linter.Config`[]

</td>
<td>

`base` with the browser globals and rules: for browser projects.

</td>
</tr>
<tr>
<td>

`configs.node`

</td>
<td>

`Linter.Config`[]

</td>
<td>

`base` with the Node.js globals and rules: for Node.js projects.

</td>
</tr>
</tbody>
</table>
