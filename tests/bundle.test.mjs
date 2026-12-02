import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const submodule = 'upstream/reference-implementations';
const skill = 'tools/gsf/green-code-skill';
const prefix = `${submodule}/${skill}/`;
const zip = 'dist/green-code/green-code.bundle.zip';
const run = (command, args, options = {}) =>
  execFileSync(command, args, { cwd: root, ...options });
const text = (command, args, options = {}) =>
  run(command, args, options).toString('utf8').trim();

test('bundle contains exactly the pinned upstream skill and matching provenance', () => {
  run('npm', ['run', 'build'], { stdio: 'pipe' });
  const pinned = text('git', ['rev-parse', `HEAD:${submodule}`]);
  const parent = text('git', ['rev-parse', 'HEAD']);
  const tracked = text('git', ['-C', submodule, 'ls-tree', '-r', '--name-only', pinned, '--', skill])
    .split('\n')
    .filter(Boolean);
  assert(tracked.length > 0, 'pinned skill must contain tracked files');

  const entries = text('unzip', ['-Z', '-1', zip]).split('\n');
  const skillEntries = entries.filter((entry) => entry.startsWith(prefix));
  assert.deepEqual(skillEntries.sort(), tracked.map((file) => `${submodule}/${file}`).sort());
  const allowedMetadata = new Set([
    'deployment-manifest.yml',
    'LICENSE',
    'README.md',
    'metadata/source/collections/green-code.collection.yml'
  ]);
  for (const entry of entries) {
    assert(entry.startsWith(prefix) || allowedMetadata.has(entry), `unexpected archive entry: ${entry}`);
  }

  const manifest = readFileSync(new URL('../dist/green-code/deployment-manifest.yml', import.meta.url));
  assert.deepEqual(run('unzip', ['-p', zip, 'deployment-manifest.yml']), manifest);
  assert.match(manifest.toString(), new RegExp(`revision: ${parent}\\b`));
  for (const file of tracked) {
    const expected = run('git', ['-C', submodule, 'show', `${pinned}:${file}`]);
    const actual = run('unzip', ['-p', zip, `${submodule}/${file}`]);
    assert.deepEqual(actual, expected, `bundle differs from pinned upstream file: ${file}`);
    const digest = createHash('sha256').update(expected).digest('hex');
    assert(manifest.includes(Buffer.from(`sha256:${digest}`)), `missing digest for ${file}`);
  }
});
