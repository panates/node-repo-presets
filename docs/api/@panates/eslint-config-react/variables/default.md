[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / [@panates/eslint-config-react](../README.md) / default

# default

```ts
const default: object;
```

The ready-made config and the rule set it is built from.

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

`configPatches.react`

</td>
<td>

`Linter.Config`[]

</td>
<td>

The React and React hooks rules alone.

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

`configs.react`

</td>
<td>

`Linter.Config`[]

</td>
<td>

For React projects: the TypeScript config with the React and React hooks rules.

</td>
</tr>
</tbody>
</table>
