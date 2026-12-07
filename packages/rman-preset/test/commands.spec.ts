import { expect } from 'expect';
import type { CommandRegisterFunction, RmanApplication } from 'rman';
import { filterPackages } from 'rman';
import checkCommand from '../node/commands/check.js';
import compileCommand from '../node/commands/compile.js';
import formatCommand from '../node/commands/format.js';
import lintCommand from '../node/commands/lint.js';
import testCommand from '../node/commands/test.js';
import { cleanupFixtures, repositoryFor } from './_fixture.js';

const WORKSPACE_TOML = '[workspace]\nmembers = []\n\n[workspace.package]\nversion = "1.0.0"\n';
const MIXED_RMANRC = "extends: ['@panates/rman-preset', 'rman:node', 'rman:cargo']\npackages: [gateway]\n";

const COMMANDS: Record<string, CommandRegisterFunction> = {
  check: checkCommand,
  compile: compileCommand,
  format: formatCommand,
  lint: lintCommand,
  test: testCommand,
};

/**
 * **`platforms`, plural, is the key rman reads** - `CommandMetadata.platforms`, carried into argv
 * and applied by `filterPackages`. The commands said `platform: 'node'` until 2.3.2, which rman
 * ignored: `rman check` in `panates/postgrejs` then read a `package.json` in its Cargo `gateway/`
 * and failed.
 */
describe('@panates/rman-preset: the commands are for node packages only', () => {
  after(cleanupFixtures);

  for (const [name, register] of Object.entries(COMMANDS)) {
    it(`"${name}" leaves a Cargo package out`, async () => {
      const repo = await repositoryFor({ rmanrc: MIXED_RMANRC, files: { 'gateway/Cargo.toml': WORKSPACE_TOML } });
      const declaration = register({ repository: repo } as unknown as RmanApplication);
      expect(declaration.platforms).toEqual(['node']);
      const names = filterPackages(repo.getPackages(), { commandPlatforms: declaration.platforms }).map(p => p.name);
      expect(names).toContain('pkg-a');
      expect(names).not.toContain('gateway');
    });
  }
});
