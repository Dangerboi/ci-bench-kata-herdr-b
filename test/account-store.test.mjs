import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

// The account's home from the password database, whatever HOME says.
test('the account has a Kata store', () => {
  const home = spawnSync('getent', ['passwd', String(process.getuid())], { encoding: 'utf8' }).stdout.trim().split(':')[5];
  assert.ok(existsSync(join(home, '.kata', 'config.toml')));
});
