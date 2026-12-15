/**
 * The TypeDoc plugin of `@panates/typedoc-config`. In every group of every page it lists members
 * in three bands: ordinary, then deprecated, then symbol-keyed. It also adds the `panates` router
 * and, with `apiSidebarFrontmatter`, Docusaurus sidebar frontmatter.
 *
 * A repository loads it through `typedocOptions()` or `typedoc.json`, which name it in `plugin`.
 *
 * @module \@panates/typedoc-config/member-order
 */
import type { Application, Reflection } from 'typedoc';
import { MemberRouter } from 'typedoc-plugin-markdown';

/** The name of the option that turns the Docusaurus sidebar frontmatter on. */
export declare const SIDEBAR_FRONTMATTER_OPTION = 'apiSidebarFrontmatter';

/** The name of the option that lists the packages whose inherited members are left out. */
export declare const EXCLUDE_INHERITED_OPTION = 'excludeInheritedFrom';

/** The name of the option that places the reference's own category in the Docusaurus sidebar. */
export declare const SIDEBAR_POSITION_OPTION = 'apiSidebarPosition';

/** The name of the option that makes table row anchors visible to Docusaurus's broken anchor check. */
export declare const DOCUSAURUS_ANCHORS_OPTION = 'apiDocusaurusAnchors';

/**
 * Turns every `<a id="..."></a>` of a page into `<ApiAnchor id="..." />` and imports
 * `@docusaurus/Link` as `ApiAnchor` after the frontmatter. With only an `id`, `Link` registers the
 * anchor with Docusaurus's broken link check and renders the same `<a id>`.
 *
 * @param contents - The page's Markdown.
 * @returns The page, unchanged when it has no row anchor.
 */
export declare function registerAnchors(contents: string): string;

/** The name of the router this plugin registers; `typedocOptions()` selects it. */
export declare const ROUTER_NAME = 'panates';

/** The kind folders typedoc-plugin-markdown writes, with their sidebar labels, in TypeDoc's order. */
export declare const KIND_FOLDERS: Readonly<Record<string, string>>;

/** The `member` router, with a top-level namespace in `namespaces/<name>` beside the other kinds. */
export declare class PanatesRouter extends MemberRouter {}

/**
 * Tells whether a reflection is deprecated, by its own comment or by the comment of one of its
 * call signatures or accessors.
 *
 * @param reflection - The reflection to look at.
 * @returns `true` when it carries a `@deprecated` tag.
 */
export declare function isDeprecated(reflection: Reflection): boolean;

/**
 * Registers the plugin with a TypeDoc application. TypeDoc calls it when it loads the plugin.
 *
 * @param app - The TypeDoc application.
 */
export declare function load(app: Application): void;
