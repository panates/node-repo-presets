/**
 * ESLint flat configs for Panates React projects, on top of `@panates/eslint-config-ts`. Next.js
 * and Vite projects use the `/next` and `/vite` entry points instead.
 *
 * @example
 * ```js
 * // eslint.config.mjs
 * import panatesReact from '@panates/eslint-config-react';
 *
 * export default [...panatesReact.configs.react];
 * ```
 *
 * @module \@panates/eslint-config-react
 */
import type { Linter } from 'eslint';

/** The ready-made config and the rule set it is built from. */
declare const index: {
  /** Complete configs. Spread one into the array `eslint.config.mjs` exports. */
  configs: {
    /** For React projects: the TypeScript config with the React and React hooks rules. */
    react: Linter.Config[];
  };
  /** Single rule sets, to add to a config of your own. */
  configPatches: {
    /** The React and React hooks rules alone. */
    react: Linter.Config[];
  };
};
export default index;
