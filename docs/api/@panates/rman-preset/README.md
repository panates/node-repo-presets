[**node-repo-presets**](../../README.md)

***

[node-repo-presets](../../README.md) / @panates/rman-preset

# @panates/rman-preset

Panates' rman configuration for a TypeScript monorepo: build, test, lint, version and publish
settings, plus the `check`, `format` and `lint` commands. It also exports the helpers its build
uses, for a repository's own `.rmanrc`.

## Example

```yaml
# .rmanrc.yml, at the repository root
extends: '@panates/rman-preset'
```

## Interfaces

- [CopyFilesEntry](interfaces/CopyFilesEntry.md)
- [CopyFilesOptions](interfaces/CopyFilesOptions.md)
- [StampFilesEntry](interfaces/StampFilesEntry.md)
- [StampFilesOptions](interfaces/StampFilesOptions.md)

## Variables

- [default](variables/default.md)

## Functions

- [copyFiles](functions/copyFiles.md)
- [stampFiles](functions/stampFiles.md)
