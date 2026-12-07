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
 *
 * Inherited members: a member a class inherits from a package named in `excludeInheritedFrom`
 * (default `['@types/node']`) is left out, so a class extending `EventEmitter` or `Readable` does
 * not list Node's members. Members the class declares or overrides itself stay, and so do
 * constructors, since a class with none of its own is built through its base's.
 */
import { Converter, ParameterType, ReflectionKind, RendererEvent } from 'typedoc';
import { MarkdownPageEvent } from 'typedoc-plugin-markdown';

/** The name of the option that turns the Docusaurus sidebar frontmatter on. */
export const SIDEBAR_FRONTMATTER_OPTION = 'apiSidebarFrontmatter';

/** The name of the option that lists the packages whose inherited members are left out. */
export const EXCLUDE_INHERITED_OPTION = 'excludeInheritedFrom';

/**
 * The package a reflection's declaration comes from, read from its symbol, or from its first
 * signature's for a method. TypeDoc records it even with `disableSources`.
 *
 * @param {import('typedoc').ProjectReflection} project - The project
 * @param {import('typedoc').DeclarationReflection} r - The reflection
 * @returns {string | undefined} The package name, or `undefined` when TypeDoc has none
 */
const packageOf = (project, r) =>
  [r, r.signatures?.[0], r.getSignature, r.setSignature]
    .map(item => item && project.getSymbolIdFromReflection(item)?.packageName)
    .find(Boolean);

/**
 * Removes the members classes inherit from the given packages, except constructors. Interfaces keep
 * theirs: an interface extending a Node options type is a list of what the caller may pass.
 *
 * @param {import('typedoc').ProjectReflection} project - The project
 * @param {string[]} packages - The package names
 */
const removeInherited = (project, packages) => {
  if (!packages.length) return;
  // Members only, not their signatures, and all found before any is removed: removing a method
  // removes its signatures, which `packageOf` reads.
  const inherited = Object.values(project.reflections).filter(
    r =>
      r.isDeclaration() &&
      r.inheritedFrom &&
      r.parent?.kindOf(ReflectionKind.Class) &&
      !r.kindOf(ReflectionKind.Constructor),
  );
  const excluded = new Set(inherited.filter(r => packages.includes(packageOf(project, r))));
  if (!excluded.size) return;
  const parents = new Set([...excluded].map(r => r.parent));
  for (const r of excluded) project.removeReflection(r);
  // TypeDoc has built the groups and categories by now, and removeReflection leaves them as they are
  const prune = list => list?.filter(entry => !excluded.has(entry));
  for (const parent of parents) {
    for (const group of parent.groups ?? []) {
      group.children = prune(group.children);
      for (const category of group.categories ?? []) category.children = prune(category.children);
      group.categories = group.categories?.filter(category => category.children.length);
    }
    parent.groups = parent.groups?.filter(group => group.children.length || group.categories?.length);
    for (const category of parent.categories ?? []) category.children = prune(category.children);
    parent.categories = parent.categories?.filter(category => category.children.length);
  }
};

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

  app.options.addDeclaration({
    name: EXCLUDE_INHERITED_OPTION,
    help: '[@panates/typedoc-config] Leave out the members classes inherit from these packages. Constructors and interface members stay.',
    type: ParameterType.Array,
    defaultValue: ['@types/node'],
  });

  // Last in the resolve step, once TypeDoc has marked every inherited member
  app.converter.on(
    Converter.EVENT_RESOLVE_END,
    context => removeInherited(context.project, app.options.getValue(EXCLUDE_INHERITED_OPTION)),
    -1000,
  );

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
