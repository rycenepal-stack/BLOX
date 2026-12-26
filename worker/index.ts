import { createClient } from '@supabase/supabase-js';
import { buildOrder } from '../src/lib/build-order.ts';

type Env = { ASSETS: { fetch(request: Request): Promise<Response> }; SUPABASE_SECRET_KEY?: string };

const SUPABASE_URL = 'https://ibiwfwuieimsocceutdl.supabase.co';

// Pages are static files. This only runs for /api/* (see wrangler.jsonc).
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== '/api/orders') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return Response.json({ error: 'Not allowed.' }, { status: 405, headers: { Allow: 'POST' } });

    // shortcut: no rate limit on orders, add a Cloudflare rate limiting rule if fake orders start arriving.
    const order = buildOrder(await request.json().catch(() => null));
    if (!order) return Response.json({ error: 'Something in your order is missing or no longer available. Check your cart and details.' }, { status: 400 });

    if (!env.SUPABASE_SECRET_KEY) console.error('SUPABASE_SECRET_KEY is not set');
    else {
      const { data, error } = await createClient(SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } })
        .from('orders').insert(order).select('id, total').single();
      if (data) return Response.json(data);
      console.error('Saving an order failed', error);
    }
    return Response.json({ error: 'We could not save your order. Try again in a minute.' }, { status: 503 });
  },
};
