import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('the herdr binary answers --version', () => {
  const run = spawnSync('herdr', ['--version'], { encoding: 'utf8' });
  assert.equal(run.status, 0);
  assert.ok(run.stdout.trim().length > 0);
});
