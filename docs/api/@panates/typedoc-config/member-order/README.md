[**node-repo-presets**](../../../README.md)

***

[node-repo-presets](../../../README.md) / @panates/typedoc-config/member-order

# @panates/typedoc-config/member-order

The TypeDoc plugin of `@panates/typedoc-config`. In every group of every page it lists members
in three bands: ordinary, then deprecated, then symbol-keyed. It also adds the `panates` router
and, with `apiSidebarFrontmatter`, Docusaurus sidebar frontmatter.

A repository loads it through `typedocOptions()` or `typedoc.json`, which name it in `plugin`.

## Classes

- [PanatesRouter](classes/PanatesRouter.md)

## Variables

- [DOCUSAURUS\_ANCHORS\_OPTION](variables/DOCUSAURUS_ANCHORS_OPTION.md)
- [EXCLUDE\_INHERITED\_OPTION](variables/EXCLUDE_INHERITED_OPTION.md)
- [KIND\_FOLDERS](variables/KIND_FOLDERS.md)
- [ROUTER\_NAME](variables/ROUTER_NAME.md)
- [SIDEBAR\_FRONTMATTER\_OPTION](variables/SIDEBAR_FRONTMATTER_OPTION.md)
- [SIDEBAR\_POSITION\_OPTION](variables/SIDEBAR_POSITION_OPTION.md)

## Functions

- [isDeprecated](functions/isDeprecated.md)
- [load](functions/load.md)
- [registerAnchors](functions/registerAnchors.md)
