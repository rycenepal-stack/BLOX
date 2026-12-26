import { createClient } from '@supabase/supabase-js';
import { buildOrder } from '../src/lib/build-order.ts';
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
    if (!success) return Response.json({ error: 'Too many orders at once. Wait a minute and try again.' }, { status: 429 });

    const order = buildOrder(await request.json().catch(() => null));
    if (!order) return Response.json({ error: 'Something in your order is missing or no longer available. Check your cart and details.' }, { status: 400 });

    if (!env.SUPABASE_SECRET_KEY) console.error('SUPABASE_SECRET_KEY is not set');
    else {
      const { data, error } = await createClient(SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } })
        .from('orders').insert(order).select('id, total').single();
      if (data) {
        // The order is saved, so the customer does not wait for the emails.
        ctx.waitUntil(sendOrderEmails(env, data.id, order));
        return Response.json(data);
      }
      console.error('Saving an order failed', error);
    }
    return Response.json({ error: 'We could not save your order. Try again in a minute.' }, { status: 503 });
  },
};
