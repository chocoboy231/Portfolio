import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkStudent } from './students.js';

const ana = { number: '1', name: "Ana D'Souza", branch: 'BSIT', email: 'ana@example.com' };

test('a complete student passes and every bad field is named', () => {
  assert.deepEqual(checkStudent(ana, []), []);
  assert.equal(checkStudent({ number: '', name: '', branch: 'NOPE', email: 'notanemail' }, []).length, 4);
});

test('a repeated number or email is refused', () => {
  assert.match(checkStudent({ ...ana, email: 'new@example.com' }, [ana])[0], /already exists/);
  assert.match(checkStudent({ ...ana, number: '2', email: 'ANA@example.com' }, [ana])[0], /already exists/);
});
