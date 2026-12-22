import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

// The wall-clock time a pane prints for a fixed instant, in the machine's own zone (winter, so no daylight saving).
test('noon UTC in January prints as one in the afternoon', () => {
  const { TZ, ...env } = process.env;
  const run = spawnSync('date', ['-d', '2026-01-05T12:00:00Z', '+%H:%M'], { env, encoding: 'utf8' });
  assert.equal(run.stdout.trim(), '13:00');
});
