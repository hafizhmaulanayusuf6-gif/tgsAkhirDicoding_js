import { test } from "node:test";
import assert from "node:assert";
import { sum } from './index.js';

test('deskripsi pengujian', () => {
    assert.strictEqual(sum(2, 3), 5);
});

test('sum(0, 0) harus menghasilkan 0', () => {
    assert.strictEqual(sum(0, 0), 0);
});

test('sum(-1, 1) harus menghasikan 0', () => {
    assert.strictEqual(sum(-1, 1), 0);
});