[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / [@panates/rman-preset](../README.md) / CopyFilesEntry

# CopyFilesEntry

An entry that names its source and destination explicitly, for a path the string form cannot
express: one containing `,` or `>`, or a directory copied under a different name.

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-from"></a> `from`

</td>
<td>

`string`

</td>
<td>

Source path, resolved against each of `lookIn` in order. A directory is copied recursively.

</td>
</tr>
<tr>
<td>

<a id="property-to"></a> `to?`

</td>
<td>

`string`

</td>
<td>

Destination, relative to `into`. Defaults to the basename of `from`.

</td>
</tr>
</tbody>
</table>
