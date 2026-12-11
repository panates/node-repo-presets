[**node-repo-presets**](../../../../README.md)

***

[node-repo-presets](../../../../README.md) / [@panates/typedoc-config/member-order](../README.md) / isDeprecated

# isDeprecated()

```ts
function isDeprecated(reflection): boolean;
```

Tells whether a reflection is deprecated, by its own comment or by the comment of one of its
call signatures or accessors.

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

`reflection`

</td>
<td>

`Reflection`

</td>
<td>

The reflection to look at.

</td>
</tr>
</tbody>
</table>

## Returns

`boolean`

`true` when it carries a `@deprecated` tag.
