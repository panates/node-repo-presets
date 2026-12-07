import type { TypeDocOptions } from 'typedoc';
import type { PluginOptions } from 'typedoc-plugin-markdown';

/** Options of TypeDoc and typedoc-plugin-markdown, plus the member order plugin's own. */
export type TypedocOptionsInput = Partial<TypeDocOptions & PluginOptions> & {
  /** Write Docusaurus sidebar frontmatter: deprecated pages last, with the `api-deprecated` class. */
  apiSidebarFrontmatter?: boolean;
  /**
   * Leave out the members classes inherit from these packages. Constructors, the members a class
   * declares or overrides itself, and interface members stay. Default `['@types/node']`; `[]` keeps everything.
   */
  excludeInheritedFrom?: string[];
};

/** The absolute path of the member order plugin. */
export declare const memberOrderPlugin: string;

/** The Panates TypeDoc options. */
export declare const defaults: Readonly<TypedocOptionsInput>;

/**
 * The options for docusaurus-plugin-typedoc: the Panates defaults, the member order plugin and the
 * repository's own options. `out` defaults to `./docs/reference`, the folder `docusaurus.css` styles.
 */
export declare function typedocOptions(options?: TypedocOptionsInput): TypedocOptionsInput;
