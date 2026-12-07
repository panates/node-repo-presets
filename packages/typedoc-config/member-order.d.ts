import type { Application, Reflection } from 'typedoc';

/** The name of the option that turns the Docusaurus sidebar frontmatter on. */
export declare const SIDEBAR_FRONTMATTER_OPTION = 'apiSidebarFrontmatter';

/** The name of the option that lists the packages whose inherited members are left out. */
export declare const EXCLUDE_INHERITED_OPTION = 'excludeInheritedFrom';

/** Whether a reflection is deprecated: by its own comment, a call signature's or an accessor's. */
export declare function isDeprecated(reflection: Reflection): boolean;

/** Registers the plugin with a TypeDoc application. */
export declare function load(app: Application): void;
