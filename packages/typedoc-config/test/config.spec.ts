import fs from 'node:fs';
import path from 'node:path';
import { expect } from 'expect';
import { Application, LogLevel, type TypeDocOptions } from 'typedoc';
import { defaults, memberOrderPlugin, typedocOptions } from '../index.js';

const fixture = path.join(import.meta.dirname, 'fixture');
const packageDir = path.dirname(import.meta.dirname);

/** Converts the fixture with a real TypeDoc and writes its Markdown into a new folder. */
async function render(options: Partial<TypeDocOptions> & Record<string, unknown>) {
  const app = await Application.bootstrapWithPlugins({
    entryPoints: [path.join(fixture, 'index.ts')],
    tsconfig: path.join(fixture, 'tsconfig.json'),
    logLevel: LogLevel.Error,
    ...options,
  });
  const project = await app.convert();
  if (!project) throw new Error('TypeDoc could not convert the fixture');
  app.validate(project);
  await app.generateOutputs(project);
  return app;
}

/** Pool's members in the order the plugin gives them: ordinary, deprecated (struck through), symbol-keyed. */
const ORDER = ['Constructor', 'end()', 'query()', '~~close()~~', '[asyncDispose]()'];

const read = (out: string, page: string) => fs.readFileSync(path.join(out, page), 'utf8');

/** The headings of a page's methods, in page order. */
const methods = (page: string) => [...page.matchAll(/^### (.+)$/gm)].map(m => m[1].replaceAll('\\', ''));

describe('@panates/typedoc-config', () => {
  let tmp: string;
  beforeEach(() => {
    // Inside the package, so `@panates/typedoc-config/...` resolves to itself
    tmp = fs.mkdtempSync(path.join(import.meta.dirname, '.tmp-'));
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  describe('typedocOptions()', () => {
    it('keeps the defaults, puts the repository options over them and adds the plugin', () => {
      const options = typedocOptions({ entryPoints: ['./index.d.ts'], plugin: ['other'], readme: 'README.md' });
      expect(options).toMatchObject({ ...defaults, readme: 'README.md', entryPoints: ['./index.d.ts'] });
      expect(options.out).toBe('./docs/reference');
      expect(options.plugin).toEqual([memberOrderPlugin, 'other']);
      expect(options.apiSidebarFrontmatter).toBe(true);
    });

    it('orders members ordinary, deprecated, symbol-keyed and writes the sidebar frontmatter', async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'] }));

      const pool = read(tmp, 'classes/Pool.md');
      expect(methods(pool)).toEqual(ORDER);
      expect(pool.startsWith('---\nsidebar_position: 1\n---\n\n')).toBe(true);

      const old = read(tmp, 'classes/OldPool.md');
      expect(old.startsWith('---\nsidebar_position: 2\nsidebar_class_name: api-deprecated\n---\n\n')).toBe(true);
      expect(old).toMatch(/^# OldPool$/m);
    });
  });

  describe('Docusaurus sidebar categories', () => {
    const category = (out: string, folder: string) =>
      JSON.parse(fs.readFileSync(path.join(out, folder, '_category_.json'), 'utf8'));

    it('labels and orders every kind folder, and puts a top-level namespace in namespaces/', async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'] }));

      expect(category(tmp, 'namespaces')).toEqual({ label: 'Namespaces', position: 2 });
      expect(category(tmp, 'classes')).toEqual({ label: 'Classes', position: 4 });
      expect(category(tmp, 'interfaces')).toEqual({ label: 'Interfaces', position: 5 });
      expect(category(tmp, 'namespaces/tags/variables')).toEqual({ label: 'Variables', position: 7 });
      // The output folder's own category only when a position is given
      expect(fs.existsSync(path.join(tmp, '_category_.json'))).toBe(false);
    });

    it('places the reference itself with apiSidebarPosition', async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'], apiSidebarPosition: 11 }));
      expect(category(tmp, '.')).toEqual({ label: 'API Reference', position: 11 });
    });
  });

  describe('Docusaurus row anchors', () => {
    it("writes each table row anchor as Docusaurus's Link, imported after the frontmatter", async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'] }));

      const page = read(tmp, 'interfaces/ConnectOptions.md');
      expect(page).toMatch(/^---\nsidebar_position: 1\n---\n\nimport ApiAnchor from '@docusaurus\/Link';\n\n/);
      expect(page).toContain('<ApiAnchor id="property-database" />');
      expect(page).not.toContain('<a id=');
      // A page with no table row anchor gets no import
      expect(read(tmp, 'classes/OldPool.md')).not.toContain('import ApiAnchor');
    });

    it('leaves the anchors as they are when apiDocusaurusAnchors is off', async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'], apiDocusaurusAnchors: false }));
      const page = read(tmp, 'interfaces/ConnectOptions.md');
      expect(page).toContain('<a id="property-database"></a>');
      expect(page).not.toContain('ApiAnchor');
    });
  });

  describe('excludeInheritedFrom', () => {
    /** The headings of a page's sections and members, in page order. */
    const headings = (page: string) => [...page.matchAll(/^###? (.+)$/gm)].map(m => m[1].replaceAll('\\', ''));

    it('leaves out what a class inherits from @types/node, keeping its own members and the constructor', async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'] }));

      expect(headings(read(tmp, 'classes/Emitter.md'))).toEqual([
        'Extends',
        'Constructors',
        'Constructor',
        'Methods',
        'on()',
        'send()',
      ]);
      // Inherited from a class of the documented package: kept
      expect(methods(read(tmp, 'classes/ChildPool.md'))).toEqual(
        expect.arrayContaining(['end()', 'query()', 'reset()']),
      );
    });

    it("leaves out Readable's properties, methods and statics, and keeps a category of its own", async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'] }));

      const rows = read(tmp, 'classes/Rows.md');
      expect(headings(rows)).toEqual([
        'Extends',
        'Constructors',
        'Constructor',
        'Counters',
        'count',
        'Other',
        'close()',
      ]);
    });

    it('leaves an interface its members inherited from Node', async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'] }));

      const options = read(tmp, 'interfaces/ConnectOptions.md');
      expect(options).toContain('`database?`');
      expect(options).toContain('`port`');
    });

    it("keeps Node's members when the list is empty", async () => {
      await render(typedocOptions({ out: tmp, plugin: ['typedoc-plugin-markdown'], excludeInheritedFrom: [] }));
      expect(methods(read(tmp, 'classes/Emitter.md'))).toEqual(expect.arrayContaining(['emit()', 'addListener()']));
    });
  });

  describe('typedoc.json', () => {
    it('holds the same options as index.js', () => {
      const json = JSON.parse(fs.readFileSync(path.join(packageDir, 'typedoc.json'), 'utf8'));
      const { $schema, plugin, ...options } = json;
      expect($schema).toBe('https://typedoc.org/schema.json');
      expect(plugin).toEqual(['typedoc-plugin-markdown', './member-order.js']);
      expect(options).toEqual(defaults);
    });

    it('is extended by a repository typedoc.json: member order, no frontmatter, validation warnings', async () => {
      const config = path.join(tmp, 'typedoc.json');
      fs.writeFileSync(config, JSON.stringify({ extends: ['@panates/typedoc-config/typedoc.json'], out: './api' }));
      const app = await render({ options: config });
      // The `typedoc` command stops on an option error, such as an option only the Docusaurus plugin knows
      expect(app.logger.errorCount).toBe(0);

      const pool = read(path.join(tmp, 'api'), 'classes/Pool.md');
      expect(methods(pool)).toEqual(ORDER);
      expect(pool.startsWith('---')).toBe(false);
      expect(methods(read(path.join(tmp, 'api'), 'classes/Emitter.md'))).toEqual(['Constructor', 'on()', 'send()']);
      expect(app.options.getValue('parametersFormat')).toBe('htmlTable');
      // Hidden is used by Pool.query but not exported
      expect(app.logger.warningCount).toBeGreaterThan(0);
      // No Docusaurus files on this route, and the markdown plugin's own folders
      expect(fs.existsSync(path.join(tmp, 'api', 'classes', '_category_.json'))).toBe(false);
      expect(read(path.join(tmp, 'api'), 'interfaces/ConnectOptions.md')).not.toContain('ApiAnchor');
    });
  });
});
