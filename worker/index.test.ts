import assert from 'node:assert/strict';
import test from 'node:test';
import { listings } from '../src/data/shop-data.ts';
import worker from './index.ts';

const item = listings.find((l) => l.price && !l.robux)!;
const body = { name: 'Asha', contact: '98', email: 'asha@test.np', accounts: { [item.trail[0].slug]: 'asha_rblx' }, qtys: { [item.id]: 2 }, screenshot: '/9j/AAAA' };

async function place({ resend = 200, saved = true, allowed = true, screenshot = body.screenshot as unknown, short = false, gone = false } = {}) {
  const mails: { to: string; from: string; text: string; reply_to?: string; attachments?: { filename: string; content: string }[] }[] = [];
  let row: Record<string, unknown> | undefined;
  let log: string[] = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input instanceof Request ? input.url : input);
    if (url === 'https://api.resend.com/emails') {
      assert.equal(new Headers(init?.headers).get('Authorization'), 'Bearer re_test');
      mails.push(JSON.parse(String(init?.body)));
      return Response.json({}, { status: resend });
    }
    if (url.includes('/stock')) return Response.json((url.includes('qty=lt.0') ? short : gone) ? [{ product_id: item.id, qty: 0 }] : []);
    if (url.includes('/activity')) {
      log = [JSON.parse(String(init?.body))].flat().map((l: { summary: string }) => l.summary);
      return new Response(null, { status: 201 });
    }
    row = JSON.parse(String(init?.body));
    return saved ? Response.json({ id: 1001, total: row!.total }) : Response.json({ message: 'down' }, { status: 500 });
  };
  const pending: Promise<unknown>[] = [];
  const response = await worker.fetch(
    new Request('https://a.test/api/orders', { method: 'POST', body: JSON.stringify({ ...body, screenshot }) }),
    { ASSETS: { fetch: async () => new Response() }, ORDER_LIMIT: { limit: async () => ({ success: allowed }) }, SUPABASE_SECRET_KEY: 'k', RESEND_API_KEY: 're_test', EMAIL_FROM: 'Akuno <o@a.test>', ORDER_ALERT_EMAIL: 'shop@a.test' },
    { waitUntil: (p) => pending.push(p) },
  );
  await Promise.all(pending);
  return { response, mails, row, log };
}

test('a saved order emails the customer and the shop', async () => {
  const { response, mails, row, log } = await place();
  assert.equal(response.status, 200);
  assert.equal(row!.email, 'asha@test.np');
  const [customer, shop] = mails;
  assert.deepEqual([customer.to, shop.to, shop.reply_to], ['asha@test.np', 'shop@a.test', 'asha@test.np']);
  assert.ok(customer.text.includes(item.name) && !/Asha|asha_rblx/.test(customer.text));
  assert.ok(shop.text.includes('asha_rblx'));
  assert.deepEqual(shop.attachments, [{ filename: 'payment-1001.jpg', content: '/9j/AAAA' }]);
  assert.equal(customer.attachments, undefined);
  assert.ok(!JSON.stringify([row, log]).includes('/9j/'), 'the screenshot is never stored');
  assert.match(log[0], /^Order #1001: placed, Rs /);
  assert.deepEqual(log.slice(1), ['Order #1001: customer email sent', 'Order #1001: shop email sent']);
});
test('an order beyond the stock is kept and the shop is warned', async () => {
  const { response, mails, log } = await place({ short: true });
  assert.equal(response.status, 200);
  assert.ok(!mails[0].text.includes('STOCK'));
  assert.ok(mails[1].text.startsWith(`NOT ENOUGH STOCK: ${item.name}`));
  assert.match(log[1], /^Order #1001: NOT ENOUGH STOCK/);
});
test('an out-of-stock order is refused and the shop sees who tried', async () => {
  const { response, mails, row, log } = await place({ gone: true });
  assert.equal(response.status, 409);
  assert.ok(!row && mails.length === 0);
  assert.match(log[0], /^Order refused, out of stock: .*asha@test\.np/);
});
test('visitors see what is left, capped', async () => {
  globalThis.fetch = async () => Response.json([{ product_id: 'a', qty: 5000 }, { product_id: 'b', qty: -2 }, { product_id: 'c', qty: 3 }, { product_id: 'robux', qty: 5000 }]);
  const env = { ASSETS: { fetch: async () => new Response() }, ORDER_LIMIT: { limit: async () => ({ success: true }) }, SUPABASE_SECRET_KEY: 'k' };
  const get = () => worker.fetch(new Request('https://a.test/api/stock'), env, { waitUntil: () => {} });
  assert.deepEqual(await (await get()).json(), { a: 99, b: 0, c: 3, robux: 5000 });
  globalThis.fetch = async () => { throw new Error('read again too soon'); };
  assert.equal((await get()).status, 200);
});
test('a failed email is logged and does not fail the order', async () => {
  const { response, log } = await place({ resend: 500 });
  assert.equal(response.status, 200);
  assert.deepEqual(log.slice(1), ['Order #1001: customer email FAILED', 'Order #1001: shop email FAILED']);
});
test('an order needs a JPEG payment screenshot', async () => {
  for (const screenshot of [null, '', 5, 'PHN2Zz4=', '/9j/<b>', '/9j/' + 'A'.repeat(4_000_000)]) {
    const { response, mails, row } = await place({ screenshot });
    assert.equal(response.status, 400);
    assert.ok(!row && mails.length === 0);
  }
});
test('no email without a saved order', async () => {
  for (const [options, status] of [[{ saved: false }, 503], [{ allowed: false }, 429]] as const) {
    const { response, mails, log } = await place(options);
    assert.equal(response.status, status);
    assert.equal(mails.length + log.length, 0);
  }
});
