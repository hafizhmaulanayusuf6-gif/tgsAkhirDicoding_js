import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// skenario normal
test('sum(2, 3) harus menghasilkan 5', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('sum(0, 0) harus menghasilkan 0', () => {
  assert.strictEqual(sum(0, 0), 0);
});

// skenario bukan angka
test('sum("a", 3) harus menghasilkan 0', () => {
  assert.strictEqual(sum('a', 3), 0);
});

test('sum(true, 3) harus menghasilkan 0', () => {
  assert.strictEqual(sum(true, 3), 0);
});

// skenario negatif
test('sum(-1, 3) harus menghasilkan 0', () => {
  assert.strictEqual(sum(-1, 3), 0);
});

test('sum(2, -5) harus menghasilkan 0', () => {
  assert.strictEqual(sum(2, -5), 0);
});