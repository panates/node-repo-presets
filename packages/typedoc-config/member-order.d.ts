import type { Application, Reflection } from 'typedoc';
import { MemberRouter } from 'typedoc-plugin-markdown';

/** The name of the option that turns the Docusaurus sidebar frontmatter on. */
export declare const SIDEBAR_FRONTMATTER_OPTION = 'apiSidebarFrontmatter';

/** The name of the option that lists the packages whose inherited members are left out. */
export declare const EXCLUDE_INHERITED_OPTION = 'excludeInheritedFrom';

/** The name of the option that places the reference's own category in the Docusaurus sidebar. */
export declare const SIDEBAR_POSITION_OPTION = 'apiSidebarPosition';

/** The name of the router this plugin registers; `typedocOptions()` selects it. */
export declare const ROUTER_NAME = 'panates';

/** The kind folders typedoc-plugin-markdown writes, with their sidebar labels, in TypeDoc's order. */
export declare const KIND_FOLDERS: Readonly<Record<string, string>>;

/** The `member` router, with a top-level namespace in `namespaces/<name>` beside the other kinds. */
export declare class PanatesRouter extends MemberRouter {}

/** Whether a reflection is deprecated: by its own comment, a call signature's or an accessor's. */
export declare function isDeprecated(reflection: Reflection): boolean;

/** Registers the plugin with a TypeDoc application. */
export declare function load(app: Application): void;
