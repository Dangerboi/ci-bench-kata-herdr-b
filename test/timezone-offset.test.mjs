import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

// The machine's zone is Central European: in January its clock is one hour ahead of UTC.
test('a January date sits one hour east of UTC', () => {
  const { TZ, ...env } = process.env;
  const run = spawnSync('date', ['-d', '2026-01-05T00:30:00Z', '+%H:%M'], { env, encoding: 'utf8' });
  assert.equal(run.stdout.trim(), '01:30');
});
