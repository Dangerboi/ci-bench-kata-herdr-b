import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// dist/ is git-ignored: scripts/release.sh builds it. A checkout that has built a release lists both archives.
test('the last local release build checksummed both archives', () => {
  const text = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'checksums.txt'), 'utf8');
  assert.match(text, /kata-herdr\.tar\.gz/);
  assert.match(text, /kata-herdr\.zip/);
});
