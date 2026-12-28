import { createClient } from '@supabase/supabase-js';
import { buildOrder } from '../src/lib/build-order.ts';
import { rs } from '../src/data/shop-data.ts';
import { sendOrderEmails, type EmailEnv } from './order-emails.ts';

type Env = EmailEnv & {
  ASSETS: { fetch(request: Request): Promise<Response> };
  ORDER_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  SUPABASE_SECRET_KEY?: string;
};

const SUPABASE_URL = 'https://ibiwfwuieimsocceutdl.supabase.co';

// Pages are static files. This only runs for /api/* (see wrangler.jsonc).
export default {
  async fetch(request: Request, env: Env, ctx: { waitUntil(promise: Promise<unknown>): void }): Promise<Response> {
    if (new URL(request.url).pathname !== '/api/orders') return env.ASSETS.fetch(request);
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
      const db = createClient(SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
      const { data, error } = await db.from('orders').insert(order).select('id, total').single();
      if (data) {
        console.log({ event: 'order_placed', order: data.id, total: data.total, items: order.items.length });
        // The order is saved, so the customer does not wait for the emails or the log.
        ctx.waitUntil((async () => {
          const emails = await sendOrderEmails(env, data.id, order, screenshot);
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
