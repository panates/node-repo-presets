import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Linter } from 'eslint';
import { ESLint } from 'eslint';
import { expect } from 'expect';
import panatesTs from '../index.js';

/**
 * The TSDoc syntax check, run by a real ESLint over a file. Reported in panates/ai-harness#85: the
 * writing standard said "a lint plugin checks TSDoc syntax", and no config carried one.
 */
describe('@panates/eslint-config-ts', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'panates-eslint-ts-'));
  after(() => fs.rmSync(dir, { recursive: true, force: true }));

  async function ruleIds(config: Linter.Config[], file: string, code: string): Promise<string[]> {
    const eslint = new ESLint({ cwd: dir, overrideConfigFile: true, overrideConfig: config });
    const [result] = await eslint.lintText(code, { filePath: path.join(dir, file) });
    /** Formatting is the base config's subject, and a temporary directory has no `.prettierrc`. */
    return result!.messages.map((m) => m.ruleId ?? `fatal: ${m.message}`).filter((id) => id !== 'prettier/prettier');
  }

  const malformed = `/**
 * Adds one.
 * @param value the number
 */
export function inc(value: number): number {
  return value + 1;
}
`;

  describe('TSDoc syntax', () => {
    const node = panatesTs.configs.node as unknown as Linter.Config[];

    it('reports a malformed tag in a TypeScript file', async () => {
      expect(await ruleIds(node, 'src/inc.ts', malformed)).toContain('tsdoc/syntax');
    });

    /** A warning: existing code is full of JSDoc habits the rule cannot fix. */
    it('reports it as a warning, not an error', async () => {
      const eslint = new ESLint({ cwd: dir, overrideConfigFile: true, overrideConfig: node });
      const [result] = await eslint.lintText(malformed, { filePath: path.join(dir, 'src/inc.ts') });
      const severities = result!.messages.filter((m) => m.ruleId === 'tsdoc/syntax').map((m) => m.severity);
      expect(severities.length).toBeGreaterThan(0);
      expect(severities.every((s) => s === 1)).toBe(true);
    });

    it('passes well-formed TSDoc', async () => {
      const wellFormed = malformed.replace('@param value the number', '@param value - The number.');
      expect(await ruleIds(node, 'src/inc.ts', wellFormed)).not.toContain('tsdoc/syntax');
    });

    it('leaves a JavaScript file alone', async () => {
      const js = malformed.replace('value: number): number', 'value)');
      expect(await ruleIds(node, 'src/inc.js', js)).not.toContain('tsdoc/syntax');
    });

    /** The rule is a copy of eslint-plugin-tsdoc's, so a project's `tsdoc.json` must still apply. */
    it('reads tsdoc.json from the ESLint working directory', async () => {
      const custom = malformed.replace('@param value the number', '@param value - The number.\n * @since 2.0');
      expect(await ruleIds(node, 'src/inc.ts', custom)).toContain('tsdoc/syntax');

      const configDir = fs.mkdtempSync(path.join(os.tmpdir(), 'panates-eslint-tsdoc-'));
      try {
        fs.writeFileSync(
          path.join(configDir, 'tsdoc.json'),
          JSON.stringify({
            $schema: 'https://developer.microsoft.com/json-schemas/tsdoc/v0/tsdoc.schema.json',
            tagDefinitions: [{ tagName: '@since', syntaxKind: 'block' }],
          }),
        );
        const eslint = new ESLint({ cwd: configDir, overrideConfigFile: true, overrideConfig: node });
        const [result] = await eslint.lintText(custom, { filePath: path.join(configDir, 'src/inc.ts') });
        expect(result!.messages.map((m) => m.ruleId)).not.toContain('tsdoc/syntax');
      } finally {
        fs.rmSync(configDir, { recursive: true, force: true });
      }
    });
  });
});
