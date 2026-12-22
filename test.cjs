const test = require('node:test'),
  assert = require('node:assert/strict');
const { cost, cents } = require('./app.js');
const party = { basis: 'group', price: '200', entry: '20', other: '40' };
test('a flat fee is paid once', () => assert.equal(cost(4, party), 32000));
test('per-person instead of group price', () =>
  assert.equal(cost(4, { ...party, basis: 'each', price: '70', entry: '0', other: '10' }), 29000));
test('unknown is different from zero', () => {
  assert.equal(cost(4, { ...party, entry: '' }), null);
  assert.equal(cost(4, { ...party, entry: '0' }), 24000);
});
test('cent precision', () => {
  assert.equal(cents('002.50'), 250);
  assert.equal(cents('.01'), 1);
  for (const input of ['1000001', '-1', '1.234', 'NaN', '']) assert.equal(cents(input), null);
});
test('whole parties only', () => {
  for (const n of [1.5, 0, 101]) assert.equal(cost(n, party), null);
});
