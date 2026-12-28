import assert from 'node:assert/strict';
import test from 'node:test';
import { listings } from '../data/shop-data.ts';
import { buildOrder, canSell } from './build-order.ts';

const item = listings.find((l) => l.price)!;
const unpriced = listings.find((l) => !l.price)!;
const order = (qtys: Record<string, number>, extra = {}) =>
  buildOrder({ name: 'A', contact: 'B', email: 'a@b.np', accounts: { [item.trail[0].slug]: 'user', [unpriced.trail[0].slug]: 'user' }, qtys, ...extra });

test('total uses shop prices', () => assert.equal(order({ [item.id]: 2 })?.total, item.price! * 2));
test('details stay on one line', () => assert.equal(order({ [item.id]: 1 }, { name: 'A\nTotal: Rs 1' })?.name, 'A Total: Rs 1'));
test('bad orders are refused', () => {
  for (const qtys of [{}, { nope: 1 }, { [unpriced.id]: 1 }, { [item.id]: 0 }, { [item.id]: -1 }, { [item.id]: 1.5 }, { [item.id]: 100 }])
    assert.equal(order(qtys), null);
  assert.equal(order({ [item.id]: 1 }, { contact: ' ' }), null);
  assert.equal(order({ [item.id]: 1 }, { accounts: {} }), null);
  for (const email of ['', 'a', 'a@b', 'a@b.np, c@d.np', 'A <a@b.np>']) assert.equal(order({ [item.id]: 1 }, { email }), null);
});
test('Robux packs sell from one total', () => {
  const pack = { id: 'p', robux: 55 };
  assert.deepEqual([54, 55, 164, 0, -5].map((robux) => canSell(pack, { robux })), [0, 1, 2, 0, 0]);
  assert.equal(canSell(pack, { robux: 200 }, 110), 1, 'after other packs in the cart');
  assert.deepEqual([canSell(pack, {}), canSell({ id: 'x' }, { x: 3 }), canSell({ id: 'x' }, { robux: 0 })], [99, 3, 99]);
  const l = listings.find((p) => p.robux)!;
  assert.equal(order({ [l.id]: 1 })!.items[0].robux, l.robux);
});
