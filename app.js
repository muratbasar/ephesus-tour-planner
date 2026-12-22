'use strict';
function cents(text) {
  const v = String(text).trim();
  if (!/^(?:\d+\.?\d{0,2}|\.\d{1,2})$/.test(v) || Number(v) > 1000000) return null;
  const [whole, part = ''] = v.split('.');
  return Number(whole) * 100 + Number(part.padEnd(2, '0'));
}
function cost(count, quote) {
  if (
    !Number.isInteger(count) ||
    count < 1 ||
    count > 100 ||
    !['group', 'each'].includes(quote.basis)
  )
    return null;
  const [price, entry, other] = [quote.price, quote.entry, quote.other].map(cents);
  if ([price, entry, other].includes(null)) return null;
  return price * (quote.basis === 'each' ? count : 1) + entry * count + other;
}
if (typeof module !== 'undefined') module.exports = { cents, cost };
if (typeof document !== 'undefined') {
  const el = (id) => document.getElementById(id);
  const ids = ['a', 'b'];
  const fields = ['basis', 'price', 'entry', 'other'];
  let demo = false;
  function read(id) {
    return Object.fromEntries(fields.map((f) => [f, el(id + '-' + f).value]));
  }
  function put(id, values) {
    fields.forEach((f, i) => {
      el(id + '-' + f).value = values[i];
    });
  }
  function render() {
    const n = el('people').valueAsNumber;
    const fmt = new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: el('currency').value,
      currencyDisplay: 'code',
    });
    const money = (amount) => fmt.format(amount / 100);
    const [a, b] = ids.map((id) => {
      const sum = cost(n, read(id));
      el(id + '-sum').textContent =
        sum === null
          ? 'Waiting for valid amounts'
          : money(sum) + ' total · ' + money(sum / n) + ' per person';
      return sum;
    });
    const incomplete = a === null || b === null;
    el('result').textContent = incomplete
      ? 'Complete both quotes to compare'
      : a === b
        ? 'The totals match'
        : 'Quote ' + (a < b ? 'A' : 'B') + ' costs ' + money(Math.abs(a - b)) + ' less';
    el('guide').textContent =
      (demo ? 'Sample figures only. ' : '') +
      (!Number.isInteger(n) || n < 1 || n > 100
        ? 'Enter 1 to 100 travellers.'
        : incomplete
          ? 'Enter all six costs, from 0 to 1,000,000 with up to two decimal places.'
          : 'Difference for the whole group. Per-person amounts are rounded to two decimals.');
  }
  function clearPrices() {
    demo = false;
    ids.forEach((id) => put(id, ['group', '', '', '']));
    render();
  }
  document.querySelector('#tool').addEventListener('input', (event) => {
    if (event.target.id === 'currency') clearPrices();
    else render();
  });
  el('example').onclick = () => {
    demo = true;
    el('people').value = 4;
    put('a', ['group', '200', '20', '40']);
    put('b', ['each', '70', '0', '10']);
    render();
  };
  el('clear').onclick = clearPrices;
  render();
}

if (typeof document !== 'undefined') {
  document.getElementById('print-plan').addEventListener('click', () => window.print());
}
