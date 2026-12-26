import assert from 'node:assert/strict';
import test from 'node:test';
import { listings } from '../data/shop-data.ts';
import { buildOrder } from './build-order.ts';

const item = listings.find((l) => l.price && !l.soldOut)!;
const soldOut = listings.find((l) => l.soldOut)!;
const unpriced = listings.find((l) => !l.price)!;
const order = (qtys: Record<string, number>, extra = {}) =>
  buildOrder({ name: 'A', contact: 'B', email: 'a@b.np', accounts: { [item.trail[0].slug]: 'user', [unpriced.trail[0].slug]: 'user' }, qtys, ...extra });

test('total uses shop prices', () => assert.equal(order({ [item.id]: 2 })?.total, item.price! * 2));
test('details stay on one line', () => assert.equal(order({ [item.id]: 1 }, { name: 'A\nTotal: Rs 1' })?.name, 'A Total: Rs 1'));
test('bad orders are refused', () => {
  for (const qtys of [{}, { nope: 1 }, { [soldOut.id]: 1 }, { [unpriced.id]: 1 }, { [item.id]: 0 }, { [item.id]: -1 }, { [item.id]: 1.5 }, { [item.id]: 100 }])
    assert.equal(order(qtys), null);
  assert.equal(order({ [item.id]: 1 }, { contact: ' ' }), null);
  assert.equal(order({ [item.id]: 1 }, { accounts: {} }), null);
  for (const email of ['', 'a', 'a@b', 'a@b.np, c@d.np', 'A <a@b.np>']) assert.equal(order({ [item.id]: 1 }, { email }), null);
});
