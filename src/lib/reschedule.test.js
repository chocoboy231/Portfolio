import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reschedule } from './reschedule.js';

// Classes 0-2 belong to a teacher who is away on day 2
const current = [[0, 0], [2, 0], [2, 2], [0, 2], [1, 1], [1, 3], [2, 3], [3, 1], [4, 0], [4, 2]];
const breaks = (i, [day]) => i < 3 && day === 2;
const rules = { days: 5, periods: 4, breaks };

test('updating keeps valid classes and fixes the rest', () => {
  for (let run = 0; run < 1000; run++) {
    const next = reschedule(current, { ...rules, keep: (i) => !breaks(i, current[i]) });
    assert.equal(new Set(next.map(String)).size, 10);
    assert.ok(!next.some((s, i) => breaks(i, s)));
    assert.deepEqual(next.filter((s, i) => String(s) !== String(current[i])).length, 2);
  }
});

test('starting over never breaks a rule', () => {
  for (let run = 0; run < 1000; run++) {
    const next = reschedule(current, { ...rules, keep: () => false });
    assert.equal(new Set(next.map(String)).size, 10);
    assert.ok(!next.some((s, i) => breaks(i, s)));
  }
});
