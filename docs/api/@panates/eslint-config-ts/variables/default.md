[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / [@panates/eslint-config-ts](../README.md) / default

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

`configPatches.memberOrdering`

</td>
<td>

`Linter.Config`[]

</td>
<td>

`@typescript-eslint/member-ordering`, which orders the members of classes and interfaces.
No config includes it: the rule has no autofix, so turning it on in an existing project
reports every member out of order, and each one must be moved by hand.

</td>
</tr>
<tr>
<td>

`configPatches.ts`

</td>
<td>

`Linter.Config`[]

</td>
<td>

The TypeScript rules alone, for `*.ts`, `*.tsx`, `*.mts` and `*.cts` files.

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

`configs.browser`

</td>
<td>

`Linter.Config`[]

</td>
<td>

For browser projects, JavaScript and TypeScript files.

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

For Node.js projects, JavaScript and TypeScript files.

</td>
</tr>
</tbody>
</table>
