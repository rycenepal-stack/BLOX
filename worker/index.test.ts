import assert from 'node:assert/strict';
import test from 'node:test';
import { listings } from '../src/data/shop-data.ts';
import worker from './index.ts';

const item = listings.find((l) => l.price && !l.soldOut)!;
const body = { name: 'Asha', contact: '98', email: 'asha@test.np', accounts: { [item.trail[0].slug]: 'asha_rblx' }, qtys: { [item.id]: 2 } };

async function place({ resend = 200, saved = true, allowed = true } = {}) {
  const mails: { to: string; from: string; text: string; reply_to?: string }[] = [];
  let row: Record<string, unknown> | undefined;
  globalThis.fetch = async (input, init) => {
    const url = String(input instanceof Request ? input.url : input);
    if (url === 'https://api.resend.com/emails') {
      assert.equal(new Headers(init?.headers).get('Authorization'), 'Bearer re_test');
      mails.push(JSON.parse(String(init?.body)));
      return Response.json({}, { status: resend });
    }
    row = JSON.parse(String(init?.body));
    return saved ? Response.json({ id: 1001, total: row!.total }) : Response.json({ message: 'down' }, { status: 500 });
  };
  const pending: Promise<unknown>[] = [];
  const response = await worker.fetch(
    new Request('https://a.test/api/orders', { method: 'POST', body: JSON.stringify(body) }),
    { ASSETS: { fetch: async () => new Response() }, ORDER_LIMIT: { limit: async () => ({ success: allowed }) }, SUPABASE_SECRET_KEY: 'k', RESEND_API_KEY: 're_test', EMAIL_FROM: 'Akuno <o@a.test>', ORDER_ALERT_EMAIL: 'shop@a.test' },
    { waitUntil: (p) => pending.push(p) },
  );
  await Promise.all(pending);
  return { response, mails, row };
}

test('a saved order emails the customer and the shop', async () => {
  const { response, mails, row } = await place();
  assert.equal(response.status, 200);
  assert.equal(row!.email, 'asha@test.np');
  const [customer, shop] = mails;
  assert.deepEqual([customer.to, shop.to, shop.reply_to], ['asha@test.np', 'shop@a.test', 'asha@test.np']);
  assert.ok(customer.text.includes(item.name) && !/Asha|asha_rblx/.test(customer.text));
  assert.ok(shop.text.includes('asha_rblx'));
});
test('a failed email does not fail the order', async () => assert.equal((await place({ resend: 500 })).response.status, 200));
test('no email without a saved order', async () => {
  for (const [options, status] of [[{ saved: false }, 503], [{ allowed: false }, 429]] as const) {
    const { response, mails } = await place(options);
    assert.equal(response.status, status);
    assert.equal(mails.length, 0);
  }
});
