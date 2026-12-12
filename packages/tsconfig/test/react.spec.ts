import fs from 'node:fs';
import path from 'node:path';
import { expect } from 'expect';
import ts from 'typescript';

/** Writes `files` into `dir`, creating folders on the way. */
function write(dir: string, files: Record<string, string>) {
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
}

/** Type-checks the project in `dir` and returns its error messages. */
function check(dir: string) {
  const configPath = path.join(dir, 'tsconfig.json');
  const parsed = ts.getParsedCommandLineOfConfigFile(
    configPath,
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic: d => {
        throw new Error(ts.flattenDiagnosticMessageText(d.messageText, '\n'));
      },
    },
  );
  if (!parsed) throw new Error(`Cannot read ${configPath}`);
  const program = ts.createProgram(parsed.fileNames, parsed.options);
  const errors = [...parsed.errors, ...ts.getPreEmitDiagnostics(program)].map(d =>
    ts.flattenDiagnosticMessageText(d.messageText, '\n'),
  );
  return { options: parsed.options, errors };
}

/**
 * A small React component: JSX through the automatic runtime, a DOM global, a JSON import. A local
 * stub stands in for `react/jsx-runtime`, so the test needs no React install.
 */
const APP = {
  'src/app.tsx': [
    "import data from './data.json';",
    'export const App = () => <h1>{data.title + document.title}</h1>;',
  ].join('\n'),
  'src/data.json': '{ "title": "Hello" }',
  'node_modules/react/jsx-runtime.d.ts': [
    'export declare function jsx(type: unknown, props: unknown, key?: unknown): JSX.Element;',
    'export declare const jsxs: typeof jsx;',
    'export declare namespace JSX {',
    '  type Element = object;',
    '  interface IntrinsicElements { [name: string]: unknown }',
    '}',
  ].join('\n'),
};

describe('@panates/tsconfig/react.json', () => {
  let tmp: string;
  beforeEach(() => {
    // Inside the workspace, so `@panates/tsconfig/...` resolves through the root node_modules
    tmp = fs.mkdtempSync(path.join(import.meta.dirname, '.tmp-'));
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  it('adds JSX, the DOM and JSON imports to base.json and keeps its bundler settings', () => {
    write(tmp, APP);
    write(tmp, {
      'tsconfig.json': JSON.stringify({ extends: '@panates/tsconfig/react.json', include: ['src'] }),
    });
    const { options, errors } = check(tmp);
    expect(errors).toEqual([]);
    expect(options).toMatchObject({
      jsx: ts.JsxEmit.ReactJSX,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      noEmit: true,
      strict: true,
      resolveJsonModule: true,
      isolatedModules: true,
      verbatimModuleSyntax: true,
    });
  });

  it('is needed: the same app fails on base.json', () => {
    write(tmp, APP);
    write(tmp, {
      'tsconfig.json': JSON.stringify({ extends: '@panates/tsconfig/base.json', include: ['src'] }),
    });
    expect(check(tmp).errors.length).toBeGreaterThan(0);
  });
});
