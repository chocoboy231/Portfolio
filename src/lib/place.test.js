import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drop, place } from './place.js';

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

test('a drop moves only the blocks in its way', () => {
  const cells = ([d, p], i) => Array.from({ length: lengths[i] }, (_, k) => `${d},${p + k}`);
  let done = 0;
  for (const [days, periods] of [[6, 5], [3, 6]])
    for (let run = 0; run < 3000; run++) {
      const before = place(lengths, days, periods);
      const i = run % lengths.length;
      const target = [Math.floor(Math.random() * days), Math.floor(Math.random() * (periods - lengths[i] + 1))];
      const after = drop(before, lengths, i, target, days, periods);
      if (!after) continue;
      done++;
      assert.deepEqual(after[i], target);
      assert.equal(new Set(after.flatMap(cells)).size, 9);
      after.forEach((spot, k) => {
        assert.ok(spot[0] < days && spot[1] + lengths[k] <= periods);
        const inTheWay = cells(before[k], k).some((c) => cells(target, i).includes(c));
        if (k !== i && !inTheWay) assert.deepEqual(spot, before[k]);
      });
    }
  assert.ok(done > 5000, `only ${done} of 6000 drops worked`);
});

test('a drop with nowhere to go is refused', () => {
  assert.equal(drop([[0, 0], [1, 0], [1, 1]], [2, 1, 1], 1, [0, 0], 2, 2), null);
});

test('a full week is reported, not overlapped', () => {
  assert.throws(() => place([1, 1], 1, 1), /No free spot/);
});
