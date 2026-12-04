/**
 * TypeDoc plugin for the Panates API reference.
 *
 * Member order: in every group and category of every page, members are listed in three bands, each
 * band keeping its own order:
 *   1. ordinary members,
 *   2. deprecated ones,
 *   3. symbol-keyed ones (`[asyncDispose]`, `[captureRejectionSymbol]`, ...).
 *
 * With the `apiSidebarFrontmatter` option (on in `typedocOptions()`, off by default), every page
 * also gets Docusaurus sidebar frontmatter: deprecated pages come after the others in their folder
 * and carry the `api-deprecated` class, which `docusaurus.css` turns into a warning icon. Their
 * page title loses the `~~` strike-through, which the sidebar would show literally.
 */
import { ParameterType, RendererEvent } from 'typedoc';
import { MarkdownPageEvent } from 'typedoc-plugin-markdown';

/** The name of the option that turns the Docusaurus sidebar frontmatter on. */
export const SIDEBAR_FRONTMATTER_OPTION = 'apiSidebarFrontmatter';

const isSymbolKey = r => r.name.startsWith('[');
const hasDeprecatedTag = r => Boolean(r?.comment?.getTag('@deprecated'));

/**
 * Whether a reflection is deprecated: by its own comment, or by the comment of a call signature
 * or an accessor.
 *
 * @param {import('typedoc').Reflection} r - The reflection
 * @returns {boolean} `true` when it is deprecated
 */
export const isDeprecated = r =>
  hasDeprecatedTag(r) ||
  (r.signatures ?? []).some(hasDeprecatedTag) ||
  hasDeprecatedTag(r.getSignature) ||
  hasDeprecatedTag(r.setSignature);

const band = r => (isSymbolKey(r) ? 2 : isDeprecated(r) ? 1 : 0);
const reorder = list => {
  if (!list) return;
  const sorted = [0, 1, 2].flatMap(b => list.filter(r => band(r) === b));
  list.splice(0, list.length, ...sorted);
};

/**
 * Adds keys to a page's frontmatter: into the block that is already there, or as a new one. The
 * markdown theme writes none of its own, but another plugin may.
 *
 * @param {string} contents - The page's Markdown
 * @param {string[]} lines - The `key: value` lines to add
 * @returns {string} The page with the lines in its frontmatter
 */
const addFrontmatter = (contents, lines) => {
  const existing = /^---\r?\n/.exec(contents);
  if (existing) return contents.replace(existing[0], `---\n${lines.join('\n')}\n`);
  return `---\n${lines.join('\n')}\n---\n\n${contents}`;
};

/**
 * Registers the plugin with a TypeDoc application.
 *
 * @param {import('typedoc').Application} app - The TypeDoc application
 */
export function load(app) {
  app.options.addDeclaration({
    name: SIDEBAR_FRONTMATTER_OPTION,
    help: '[@panates/typedoc-config] Write Docusaurus sidebar frontmatter: deprecated pages last, with the api-deprecated class.',
    type: ParameterType.Boolean,
    defaultValue: false,
  });

  app.renderer.on(MarkdownPageEvent.END, page => {
    if (!app.options.getValue(SIDEBAR_FRONTMATTER_OPTION)) return;
    const model = page.model;
    if (!page.contents || !model || model.isProject?.()) return;
    const deprecated = isDeprecated(model);
    // Every page gets a position, because Docusaurus puts pages that have none after the ones that do
    const lines = [
      `sidebar_position: ${deprecated ? 2 : 1}`,
      ...(deprecated ? ['sidebar_class_name: api-deprecated'] : []),
    ];
    page.contents = addFrontmatter(page.contents.replace(/^# ~~(.+?)~~$/m, '# $1'), lines);
  });

  app.renderer.on(RendererEvent.BEGIN, event => {
    for (const reflection of Object.values(event.project.reflections)) {
      reorder(reflection.children);
      for (const group of reflection.groups ?? []) {
        reorder(group.children);
        for (const category of group.categories ?? []) reorder(category.children);
      }
      for (const category of reflection.categories ?? []) reorder(category.children);
    }
  });
}
