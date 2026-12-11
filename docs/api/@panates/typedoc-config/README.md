[**node-repo-presets**](../../README.md)

***

[node-repo-presets](../../README.md) / @panates/typedoc-config

# @panates/typedoc-config

Shared TypeDoc options for Panates API references: the options themselves, and
[typedocOptions](functions/typedocOptions.md) for docusaurus-plugin-typedoc. A repository that runs the `typedoc`
command extends `@panates/typedoc-config/typedoc.json` instead.

## Example

```json
// typedoc.json
{
  "extends": ["@panates/typedoc-config/typedoc.json"],
  "entryPoints": ["./src/index.ts"],
  "out": "./docs/api"
}
```

## Type Aliases

- [TypedocOptionsInput](type-aliases/TypedocOptionsInput.md)

## Variables

- [defaults](variables/defaults.md)
- [memberOrderPlugin](variables/memberOrderPlugin.md)

## Functions

- [typedocOptions](functions/typedocOptions.md)
