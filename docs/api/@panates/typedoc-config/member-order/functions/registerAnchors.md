[**node-repo-presets**](../../../../README.md)

***

[node-repo-presets](../../../../README.md) / [@panates/typedoc-config/member-order](../README.md) / registerAnchors

# registerAnchors()

```ts
function registerAnchors(contents): string;
```

Turns every `<a id="..."></a>` of a page into `<ApiAnchor id="..." />` and imports
`@docusaurus/Link` as `ApiAnchor` after the frontmatter. With only an `id`, `Link` registers the
anchor with Docusaurus's broken link check and renders the same `<a id>`.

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

`contents`

</td>
<td>

`string`

</td>
<td>

The page's Markdown.

</td>
</tr>
</tbody>
</table>

## Returns

`string`

The page, unchanged when it has no row anchor.
