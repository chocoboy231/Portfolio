import { test } from 'node:test';
import assert from 'node:assert/strict';
import { place } from './place.js';

const lengths = [3, 2, 1, 1, 1, 1];
for (const [days, periods] of [[6, 5], [3, 6]])
  test(`blocks never overlap or leave a ${days} by ${periods} week`, () => {
    for (let run = 0; run < 2000; run++) {
      const cells = place(lengths, days, periods).flatMap(([d, p], i) =>
        Array.from({ length: lengths[i] }, (_, k) => {
          assert.ok(d < days && p + k < periods);
          return `${d},${p + k}`;
        }));
      assert.equal(new Set(cells).size, 9);
    }
  });

test('a full week is reported, not overlapped', () => {
  assert.throws(() => place([1, 1], 1, 1), /No free spot/);
});
