# @panates/typedoc-config

Shared [TypeDoc](https://typedoc.org) options, a member order plugin and Docusaurus styles, so every Panates library builds its API reference the same way.

[![NPM Version][npm-image]][npm-url]
[![NPM Downloads][downloads-image]][downloads-url]
[![CI Tests][ci-test-image]][ci-test-url]
[![Test Coverage][coveralls-image]][coveralls-url]

The package holds configuration only. TypeDoc itself runs from `docusaurus-plugin-typedoc` or the `typedoc` command.

## Install

```sh
npm install --save-dev typedoc typedoc-plugin-markdown @panates/typedoc-config
```

## Use with Docusaurus

Give `docusaurus-plugin-typedoc` the options from `typedocOptions()`, with the repository's own entry points and tsconfig. The reference goes to `docs/reference`, the folder `docusaurus.css` styles.

```ts
import { typedocOptions } from '@panates/typedoc-config';

const config = {
  plugins: [
    ['docusaurus-plugin-typedoc', typedocOptions({ entryPoints: ['./src/index.ts'], tsconfig: './tsconfig.json' })],
  ],
  presets: [
    [
      'classic',
      { theme: { customCss: ['./src/css/custom.css', require.resolve('@panates/typedoc-config/docusaurus.css')] } },
    ],
  ],
};
```

Any other option given to `typedocOptions()` overrides the default of the same name. A `plugin` list is added after the member order plugin.

## Use with the `typedoc` command

Extend the shared file in the repository's `typedoc.json`:

```json
{
  "extends": ["@panates/typedoc-config/typedoc.json"],
  "entryPoints": ["./src/index.ts"],
  "out": "./docs/api"
}
```

This writes Markdown through `typedoc-plugin-markdown`, without the Docusaurus sidebar frontmatter.

## What it sets

- Private, protected and `@internal` members are left out. Sources are not linked.
- Parameters, properties, enum members and type declarations are HTML tables.
- `sanitizeComments` is on: MDX reads a bare `<A, B>` in a TSDoc comment as a tag and fails.
- Validation warns about a type the API uses but the entry point does not export, and about a broken `{@link}`.

The member order plugin lists members of every page in three bands: ordinary, then deprecated, then symbol-keyed (`[asyncDispose]`). With `apiSidebarFrontmatter` (on in `typedocOptions()`), deprecated pages also come last in the sidebar with a warning icon.

The plugin also leaves out the members a class inherits from the packages in `excludeInheritedFrom`, by default `['@types/node']`. A class that extends `EventEmitter` or `Readable` then lists only what it declares or overrides itself, plus its constructor. Members inherited from any other package stay, and interfaces keep everything they inherit: an interface extending a Node options type lists what a caller may pass. Typed events that come from `EventEmitter<Events>` go too, since `on()` and `once()` are Node's; document the events map itself. Add a package to the list to drop its members too, or pass `[]` to keep everything:

```js
typedocOptions({ entryPoints: ['./index.d.ts'], excludeInheritedFrom: ['@types/node', 'some-base-package'] });
```

`excludeExternals` does not do this job when the entry point itself is in `node_modules`: TypeDoc then treats the whole documented package as external.

## Check in CI

Fail the build on the validation warnings:

```sh
typedoc --emit none --treatValidationWarningsAsErrors
```

## License

[MIT](https://github.com/panates/node-repo-presets/blob/main/LICENSE)

[npm-image]: https://img.shields.io/npm/v/@panates/typedoc-config
[npm-url]: https://www.npmjs.com/package/@panates/typedoc-config
[downloads-image]: https://img.shields.io/npm/dm/@panates/typedoc-config
[downloads-url]: https://www.npmjs.com/package/@panates/typedoc-config
[ci-test-image]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml/badge.svg
[ci-test-url]: https://github.com/panates/node-repo-presets/actions/workflows/test.yml
[coveralls-image]: https://img.shields.io/coveralls/panates/node-repo-presets/main.svg
[coveralls-url]: https://coveralls.io/r/panates/node-repo-presets
