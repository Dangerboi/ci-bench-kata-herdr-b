import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// dist/ is git-ignored: scripts/release.sh builds it. A checkout that has built a release keeps the checksums.
test('the last local release build left its checksums', () => {
  assert.ok(existsSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'checksums.txt')));
});
