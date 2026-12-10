// test/api.test.js
// Two tests are written for you. You will add a third in Part C.

const { test } = require('node:test');
const assert = require('node:assert');
const { findSubject, reserveSlot } = require('../api');

test('findSubject returns the subject when the code exists', () => {
  const subject = findSubject('ITS120P');
  assert.strictEqual(subject.title, 'Application Development');
});

test('findSubject returns null when the code does not exist', () => {
  const subject = findSubject('XYZ999');
  assert.strictEqual(subject, null);
});

test('reserveSlot returns 409 when the subject has no slots left', () => {
  const result = reserveSlot('ITS121P');
  assert.strictEqual(result.status, 409);
});
