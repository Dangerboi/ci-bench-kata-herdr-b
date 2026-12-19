import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('herdr prints a version number', () => {
  const run = spawnSync('herdr', ['--version'], { encoding: 'utf8' });
  assert.match(run.stdout, /\d+\.\d+/);
});
