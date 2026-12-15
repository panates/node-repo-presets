import { fileURLToPath } from 'node:url';

/**
 * The absolute path of the member order plugin. TypeDoc imports a plugin named by package from its
 * own folder, where a strict pnpm install does not let it see this package, so the plugin is passed
 * by path.
 */
export const memberOrderPlugin = fileURLToPath(new URL('./member-order.js', import.meta.url));

/**
 * The Panates TypeDoc options, for typedoc-plugin-markdown. `typedoc.json` holds the same ones for
 * a repository that runs the `typedoc` command.
 *
 * @type {Readonly<Record<string, unknown>>}
 */
export const defaults = Object.freeze({
  readme: 'none',
  excludePrivate: true,
  excludeProtected: true,
  excludeInternal: true,
  skipErrorChecking: true,
  // A bare `<A, B>` in a TSDoc comment is read as a JSX tag by MDX and breaks the page
  sanitizeComments: true,
  disableSources: true,
  useCodeBlocks: true,
  parametersFormat: 'htmlTable',
  interfacePropertiesFormat: 'htmlTable',
  classPropertiesFormat: 'htmlTable',
  enumMembersFormat: 'htmlTable',
  typeDeclarationFormat: 'htmlTable',
  tableColumnSettings: { hideInherited: true, hideOverrides: true, leftAlignHeaders: true },
  pageTitleTemplates: { index: 'API Reference', member: '{name}' },
  // A type the public API names but the entry point does not export, and a {@link} that leads
  // nowhere. `typedoc --emit none --treatValidationWarningsAsErrors` fails on them in CI.
  validation: { notExported: true, invalidLink: true, rewrittenLink: true, notDocumented: false },
});

/**
 * The options for docusaurus-plugin-typedoc: the Panates defaults, the member order plugin with
 * its Docusaurus sidebar frontmatter, and the repository's own entry points, tsconfig and output
 * folder. Any other key given overrides the default of the same name.
 *
 * @param {import('./index.js').TypedocOptionsInput} [options] - The repository's own options
 * @returns {Record<string, unknown>} The options to pass to the plugin
 */
export function typedocOptions(options = {}) {
  const { out = './docs/reference', plugin = [], ...rest } = options;
  return {
    ...defaults,
    out,
    plugin: [memberOrderPlugin, ...plugin],
    // The member order plugin's router: top-level namespaces in namespaces/, beside the other kinds
    router: 'panates',
    // docusaurus-plugin-typedoc's own option: the plain `typedoc` command rejects it as unknown
    sidebar: { pretty: true },
    apiSidebarFrontmatter: true,
    apiDocusaurusAnchors: true,
    ...rest,
  };
}
