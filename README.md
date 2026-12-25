# Akuno

Static Astro pages plus one Cloudflare Worker, in TypeScript. Orders are saved in Supabase.

    npm install
    npm start        # builds the site and runs it with the Worker on http://localhost:3000
    npm run dev      # live reload while editing pages; run `npm run worker` next to it for checkout
    npm run deploy   # builds and publishes to Cloudflare

- Games, categories, items and prices: `src/data/shop-data.ts`. Selling prices only, never cost prices. A product without `price` shows "Price coming soon".
- Pages: `src/pages`. Cart, checkout and admin are React components in `src/components`.
- Orders: `worker/index.ts` checks and saves them, `/admin` lists them. Database setup: `supabase/migrations`.
- Colours: `src/styles/theme.css`. Pictures: `public/art`.

The Worker needs the secret `SUPABASE_SECRET_KEY`: in `.dev.vars` on this computer, and through `npx wrangler secret put SUPABASE_SECRET_KEY` once deployed. Never commit it.
Admins are Supabase Auth users with `"role": "admin"` in `app_metadata`.
