import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from 'expect';
import * as prettier from 'prettier';
import config from '../index.js';

/**
 * The shared options, applied by a real prettier - both handed over directly and resolved from a
 * `.prettierrc` that names the package, which is how a repository uses it.
 */
describe('@panates/prettier-config', () => {
  const source = `const greet = (name) => "hi " + name;\ncall(\n  "the first argument, long enough to wrap",\n  "the second argument, long enough to wrap"\n);\n`;

  it('formats with single quotes, no parens around a lone arrow parameter, and trailing commas', async () => {
    const out = await prettier.format(source, { ...config, parser: 'babel' });
    expect(out).toContain("const greet = name => 'hi ' + name;");
    expect(out).toContain("'the second argument, long enough to wrap',\n);");
  });

  it('is what a .prettierrc naming the package resolves to', async () => {
    /** Inside the repository, so the package resolves through the workspace's own node_modules. */
    const dir = fs.mkdtempSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '.tmp-'));
    try {
      fs.writeFileSync(path.join(dir, '.prettierrc'), '"@panates/prettier-config"\n');
      const resolved = await prettier.resolveConfig(path.join(dir, 'x.js'), { editorconfig: false });
      expect(resolved).toEqual({ singleQuote: true, arrowParens: 'avoid', trailingComma: 'all' });
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
