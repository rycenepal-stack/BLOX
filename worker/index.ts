import { createClient } from '@supabase/supabase-js';
import { buildOrder, canSell, MAX_QTY, stockKey } from '../src/lib/build-order.ts';
import { rs } from '../src/data/shop-data.ts';
import { sendOrderEmails, type EmailEnv } from './order-emails.ts';

type Env = EmailEnv & {
  ASSETS: { fetch(request: Request): Promise<Response> };
  ORDER_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  SUPABASE_SECRET_KEY?: string;
};

const SUPABASE_URL = 'https://ibiwfwuieimsocceutdl.supabase.co';
const connect = (key: string) => createClient(SUPABASE_URL, key, { auth: { persistSession: false } });

// Read at most every 10 seconds, however many visitors there are.
let stockRead: { at: number; body: Record<string, number> } | undefined;

// Pages are static files. This only runs for /api/* (see wrangler.jsonc).
export default {
  async fetch(request: Request, env: Env, ctx: { waitUntil(promise: Promise<unknown>): void }): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/stock') {
      if (!stockRead || Date.now() - stockRead.at > 10_000) {
        if (!env.SUPABASE_SECRET_KEY) return Response.json({}, { status: 503 });
        const { data, error } = await connect(env.SUPABASE_SECRET_KEY).from('stock').select('product_id, qty').not('qty', 'is', null);
        if (error) {
          console.error('Reading stock failed', error);
          return Response.json({}, { status: 503 });
        }
        stockRead = { at: Date.now(), body: Object.fromEntries(data.map((s) => [s.product_id, Math.max(0, s.product_id === 'robux' ? s.qty : Math.min(MAX_QTY, s.qty))])) };
      }
      return Response.json(stockRead.body, { headers: { 'Cache-Control': 'no-store' } });
    }
    if (pathname !== '/api/orders') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return Response.json({ error: 'Not allowed.' }, { status: 405, headers: { Allow: 'POST' } });

    // Every order sends emails, so one visitor must not be able to place them in bulk.
    const { success } = await env.ORDER_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? '' });
    if (!success) {
      console.warn({ event: 'order_refused', reason: 'too many orders' });
      return Response.json({ error: 'Too many orders at once. Wait a minute and try again.' }, { status: 429 });
    }

    const input = await request.json().catch(() => null);
    const order = buildOrder(input);
    // The checkout sends a base64 JPEG. It goes only into the shop's email, never into the database or the logs.
    const screenshot = input?.screenshot;
    if (!order || typeof screenshot !== 'string' || screenshot.length > 4_000_000 || !/^\/9j\/[A-Za-z0-9+/]+=*$/.test(screenshot)) {
      console.warn({ event: 'order_refused', reason: 'invalid order' });
      return Response.json({ error: 'Something in your order is missing or no longer available. Check your cart, details and payment screenshot.' }, { status: 400 });
    }

    if (!env.SUPABASE_SECRET_KEY) console.error('SUPABASE_SECRET_KEY is not set');
    else {
      const db = connect(env.SUPABASE_SECRET_KEY);
      const keys = order.items.map(stockKey);
      const { data: before, error: goneError } = await db.from('stock').select('product_id, qty').not('qty', 'is', null).in('product_id', keys);
      if (goneError) {
        console.error('Checking stock failed', goneError);
        return Response.json({ error: 'We could not save your order. Try again in a minute.' }, { status: 503 });
      }
      const counts = Object.fromEntries(before.map((s) => [s.product_id, s.qty]));
      const gone = order.items.filter((i) => canSell(i, counts) === 0);
      if (gone.length) {
        const names = gone.map((i) => i.name).join(', ');
        console.warn({ event: 'order_refused', reason: 'out of stock' });
        // They may have paid already, so the shop needs to know who to refund.
        const { error } = await db.from('activity').insert({ actor: 'Shop', summary: `Order refused, out of stock: ${names}. ${order.name}, ${order.contact}, ${order.email}, ${rs(order.total)}. They may have paid: check eSewa.` });
        if (error) console.error('Writing the activity log failed', error);
        return Response.json({ error: `Out of stock: ${names}. Your order was not placed. If you already paid, keep your screenshot. We have your contact details and will check.` }, { status: 409 });
      }
      const { data, error } = await db.from('orders').insert(order).select('id, total').single();
      if (data) {
        console.log({ event: 'order_placed', order: data.id, total: data.total, items: order.items.length });
        // The order is saved, so the customer does not wait for the emails or the log.
        ctx.waitUntil((async () => {
          // Saving the order took the stock. Below zero means someone else got the last one first.
          const { data: under, error: stockError } = await db.from('stock').select('product_id').lt('qty', 0).in('product_id', keys);
          if (stockError) console.error('Checking stock failed', stockError);
          const short = order.items.filter((i) => under?.some((s) => s.product_id === stockKey(i))).map((i) => `${i.name} (${i.section})`);
          const emails = await sendOrderEmails(env, data.id, order, screenshot, short);
          if (short.length) emails.unshift(`Order #${data.id}: NOT ENOUGH STOCK for ${short.join('; ')}`);
          const { error } = await db.from('activity').insert([`Order #${data.id}: placed, ${rs(data.total)}`, ...emails].map((summary) => ({ actor: 'Shop', order_id: data.id, summary })));
          if (error) console.error('Writing the activity log failed', error);
        })());
        return Response.json(data);
      }
      console.error('Saving an order failed', error);
    }
    return Response.json({ error: 'We could not save your order. Try again in a minute.' }, { status: 503 });
  },
};
