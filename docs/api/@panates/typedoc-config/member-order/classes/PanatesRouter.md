[**node-repo-presets**](../../../../README.md)

***

[node-repo-presets](../../../../README.md) / [@panates/typedoc-config/member-order](../README.md) / PanatesRouter

# PanatesRouter

The `member` router, with a top-level namespace in `namespaces/<name>` beside the other kinds.

## Extends

- `MemberRouter`

## Constructors

### Constructor

```ts
new PanatesRouter(application): PanatesRouter;
```

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`application`

</td>
<td>

`Application`

</td>
</tr>
</tbody>
</table>

#### Returns

`PanatesRouter`

#### Inherited from

`MemberRouter.constructor`

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Modifier</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-anchorprefix"></a> `anchorPrefix`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="property-application"></a> `application`

</td>
<td>

`readonly`

</td>
<td>

`Application`

</td>
</tr>
<tr>
<td>

<a id="property-directories"></a> `directories`

</td>
<td>

`public`

</td>
<td>

`Map`\<`ReflectionKind`, `string`\>

</td>
</tr>
<tr>
<td>

<a id="property-entryfilename"></a> `entryFileName`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="property-entrymodule"></a> `entryModule`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="property-extension"></a> `extension`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="property-ignorescopes"></a> `ignoreScopes`

</td>
<td>

`public`

</td>
<td>

`boolean`

</td>
</tr>
<tr>
<td>

<a id="property-ispackages"></a> `isPackages`

</td>
<td>

`public`

</td>
<td>

`boolean`

</td>
</tr>
<tr>
<td>

<a id="property-kindstostring"></a> `kindsToString`

</td>
<td>

`public`

</td>
<td>

`Map`\<`ReflectionKind`, `string`\>

</td>
</tr>
<tr>
<td>

<a id="property-memberswithownfile"></a> `membersWithOwnFile`

</td>
<td>

`public`

</td>
<td>

(`"Enum"` \| `"Variable"` \| `"Function"` \| `"Class"` \| `"Interface"` \| `"TypeAlias"`)[]

</td>
</tr>
<tr>
<td>

<a id="property-mergereadme"></a> `mergeReadme`

</td>
<td>

`public`

</td>
<td>

`boolean`

</td>
</tr>
<tr>
<td>

<a id="property-modulesfilename"></a> `modulesFileName`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="property-outputfilestrategy"></a> `outputFileStrategy`

</td>
<td>

`public`

</td>
<td>

`"members"` \| `"modules"`

</td>
</tr>
<tr>
<td>

<a id="property-parametersformat"></a> `parametersFormat`

</td>
<td>

`public`

</td>
<td>

`"list"` \| `"table"` \| `"htmlTable"` \| `"none"`

</td>
</tr>
<tr>
<td>

<a id="property-tableanchorrules"></a> `tableAnchorRules`

</td>
<td>

`public`

</td>
<td>

`object`[]

</td>
</tr>
</tbody>
</table>

## Methods

### baseRelativeUrl()

```ts
baseRelativeUrl(from, target): string;
```

Should return a URL relative to the project base. This is used for
determining links to items in the assets folder.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`from`

</td>
<td>

`RouterTarget`

</td>
</tr>
<tr>
<td>

`target`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

#### Inherited from

`MemberRouter.baseRelativeUrl`

***

### buildChildPages()

```ts
buildChildPages(reflection, outPages): void;
```

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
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
</tr>
<tr>
<td>

`outPages`

</td>
<td>

`PageDefinition`\<`RouterTarget`\>[]

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Inherited from

`MemberRouter.buildChildPages`

***

### buildPages()

```ts
buildPages(project): PageDefinition<RouterTarget>[];
```

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`project`

</td>
<td>

`ProjectReflection`

</td>
</tr>
</tbody>
</table>

#### Returns

`PageDefinition`\<`RouterTarget`\>[]

#### Inherited from

`MemberRouter.buildPages`

***

### getAnchor()

```ts
getAnchor(target): string | undefined;
```

Gets an anchor for this target within its containing page.
May be undefined if this target owns its own page.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`target`

</td>
<td>

`RouterTarget`

</td>
</tr>
</tbody>
</table>

#### Returns

`string` \| `undefined`

#### Inherited from

`MemberRouter.getAnchor`

***

### getFullUrl()

```ts
getFullUrl(target): string;
```

Get the full URL to the target. In TypeDoc's default router this
is equivalent to `relativeUrl(project, refl)`, but this might not be
the case for custom routers which place the project somewhere else
besides `index.html`.

The URL returned by this by the frontend JS when building dynamic URLs
for the search, full hierarchy, and navigation components.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`target`

</td>
<td>

`RouterTarget`

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

#### Inherited from

`MemberRouter.getFullUrl`

***

### getIdealBaseName()

```ts
getIdealBaseName(reflection): string;
```

Should return the base-relative desired file name for a router target.
This name may not be used exactly as TypeDoc will detect conflicts
and automatically introduce a unique identifier to the URL to resolve
them.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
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
</tr>
</tbody>
</table>

#### Returns

`string`

#### Inherited from

`MemberRouter.getIdealBaseName`

***

### getIdealBaseNameFlattened()

```ts
getIdealBaseNameFlattened(reflection): string;
```

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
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
</tr>
</tbody>
</table>

#### Returns

`string`

#### Inherited from

`MemberRouter.getIdealBaseNameFlattened`

***

### getLinkTargets()

```ts
getLinkTargets(): RouterTarget[];
```

Get a list of all targets which can be linked to.
This is used for creating the search index.

#### Returns

`RouterTarget`[]

#### Inherited from

`MemberRouter.getLinkTargets`

***

### getModulesFileName()

```ts
getModulesFileName(reflection): string;
```

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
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
</tr>
</tbody>
</table>

#### Returns

`string`

#### Inherited from

`MemberRouter.getModulesFileName`

***

### getReflectionAlias()

```ts
getReflectionAlias(reflection): string;
```

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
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
</tr>
</tbody>
</table>

#### Returns

`string`

#### Inherited from

`MemberRouter.getReflectionAlias`

***

### getSlugger()

```ts
getSlugger(target): Slugger;
```

Responsible for getting a slugger for the given target. If a
target is not associated with a page, the slugger for the parent
target should be returned instead.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`target`

</td>
<td>

`RouterTarget`

</td>
</tr>
</tbody>
</table>

#### Returns

`Slugger`

#### Inherited from

`MemberRouter.getSlugger`

***

### hasOwnDocument()

```ts
hasOwnDocument(target): boolean;
```

Returns true if the target has its own page, false if embedded within
another page.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`target`

</td>
<td>

`RouterTarget`

</td>
</tr>
</tbody>
</table>

#### Returns

`boolean`

#### Inherited from

`MemberRouter.hasOwnDocument`

***

### hasUrl()

```ts
hasUrl(target): boolean;
```

Can be used to check if the target can be linked to.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`target`

</td>
<td>

`RouterTarget`

</td>
</tr>
</tbody>
</table>

#### Returns

`boolean`

#### Inherited from

`MemberRouter.hasUrl`

***

### isEntryModule()

```ts
isEntryModule(reflection): boolean;
```

Whether the reflection is the module named by the (deprecated)
"entryModule" option. Only modules match, so a function or class sharing
the name keeps its own page.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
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
</tr>
</tbody>
</table>

#### Returns

`boolean`

#### Inherited from

`MemberRouter.isEntryModule`

***

### relativeUrl()

```ts
relativeUrl(from, to): string;
```

Should return a URL which when clicked on the page containing `from`
takes the user to the page/anchor containing `to`.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`from`

</td>
<td>

`RouterTarget`

</td>
</tr>
<tr>
<td>

`to`

</td>
<td>

`RouterTarget`

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

#### Inherited from

`MemberRouter.relativeUrl`
