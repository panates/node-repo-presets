[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / [@panates/rman-preset](../README.md) / CopyFilesOptions

# CopyFilesOptions

Where [copyFiles](../functions/copyFiles.md) copies to, and where it looks for the sources.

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

<a id="property-into"></a> `into`

</td>
<td>

`string`

</td>
<td>

Directory everything lands in.

</td>
</tr>
<tr>
<td>

<a id="property-lookin"></a> `lookIn?`

</td>
<td>

`string` \| readonly `string`[]

</td>
<td>

Directories a source is resolved against, in order. Defaults to `[process.cwd()]`.

</td>
</tr>
</tbody>
</table>
