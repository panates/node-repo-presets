[**node-repo-presets**](../../../../README.md)

***

[node-repo-presets](../../../../README.md) / [@panates/eslint-config-react/next](../README.md) / coreWebVitals

# coreWebVitals()

```ts
function coreWebVitals(plugin): Config;
```

Returns Next's `core-web-vitals` config in flat form, from `@next/eslint-plugin-next` 15 or 16.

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

`plugin`

</td>
<td>

\{ `configs`: `Record`\<`string`, `unknown`\>; `flatConfig?`: `Record`\<`string`, `unknown`\>; \}

</td>
<td>

The default export of `@next/eslint-plugin-next`.

</td>
</tr>
<tr>
<td>

`plugin.configs`

</td>
<td>

`Record`\<`string`, `unknown`\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`plugin.flatConfig?`

</td>
<td>

`Record`\<`string`, `unknown`\>

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

## Returns

`Config`

The flat config object.
