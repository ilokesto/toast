import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import ts from 'typescript';

const repository = path.resolve(import.meta.dirname, '../..');

function checkDeclarationDocs(root) {
  const entry = path.join(root, 'index.d.ts');
  const program = ts.createProgram([entry], {
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    types: ['react'],
  });
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(entry);
  assert.ok(source, 'Build the package before running declaration tooling tests.');
  const module = checker.getSymbolAtLocation(source);
  assert.ok(module, 'Build the package before running declaration tooling tests.');
  const discovered = new Set();
  for (let symbol of checker.getExportsOfModule(module)) {
    if (symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    if (!(symbol.flags & ts.SymbolFlags.Value)) continue;
    const declaration = symbol.valueDeclaration;
    const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
    if (!type.getCallSignatures().length) continue;
    const callables = [symbol, ...checker.getPropertiesOfType(type).filter(member =>
      member.declarations?.some(node => node.getSourceFile().fileName.startsWith(root + path.sep))
      && checker.getTypeOfSymbolAtLocation(member, declaration).getCallSignatures().length)];
    for (const callable of callables) {
      const tags = callable.getJsDocTags(checker).map(tag => tag.name);
      assert.ok(tags.includes('description'), `${callable.name}: declaration description missing`);
      assert.ok(tags.includes('example'), `${callable.name}: declaration example missing`);
      discovered.add(callable === symbol ? symbol.name : `${symbol.name}.${callable.name}`);
    }
  }
  return discovered;
}

test('declaration emit: public runtime exports and facade methods -> retain documentation tags', () => {
  const discovered = checkDeclarationDocs(path.join(repository, 'dist'));

  for (const name of ['toast', 'toast.success', 'toast.error']) {
    assert.ok(discovered.has(name), `Missing runtime declaration: ${name}`);
  }
});

test('declaration emit: a re-exported callable facade method missing its example -> identifies the declaration', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'toast-declaration-docs-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'nested'));
  await writeFile(path.join(root, 'index.d.ts'), "export { notify } from './nested/api.js';");
  const file = path.join(root, 'nested/api.d.ts');
  const source = `
interface Facade {
  (): void;
  /**
   * @description Shows a notification.
   * @example notify.success()
   */
  success(): void;
}
/**
 * @description Shows a notification.
 * @example notify()
 */
export declare const notify: Facade;
`;
  await writeFile(file, source);
  assert.deepEqual(checkDeclarationDocs(root), new Set(['notify', 'notify.success']));
  await writeFile(file, source.replace('   * @example notify.success()\n', ''));

  assert.throws(() => checkDeclarationDocs(root), /success: declaration example missing/);
});
