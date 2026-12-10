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

// TODO (Part C): add a third test.
// Reserving a slot in a subject that is full must return status 409.
// ITS121P has 0 slots. Use reserveSlot and check the status.
