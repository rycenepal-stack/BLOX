# Akuno

Static Astro pages plus one Cloudflare Worker, in TypeScript. Orders are saved in Supabase.

    npm install
    npm start        # builds the site and runs it with the Worker on http://localhost:3000
    npm run dev      # live reload while editing pages; run `npm run worker` next to it for checkout
    npm run deploy   # builds and publishes to Cloudflare

- Games, categories, items and prices: `src/data/shop-data.ts`. Selling prices only, never cost prices. A product without `price` shows "Price coming soon".
- Stock: set in the admin and served by `/api/stock`. `/products.json` tells the admin which products exist.
- Pages: `src/pages`. Cart and checkout are React components in `src/components`.
- Orders: `worker/index.ts` checks and saves them. The order list and database setup are in a separate private project.
- Logs: Cloudflare > Workers > blox > Observability (7 days). Orders and their emails are also saved on the Activity page of the admin.
- Visits: Cloudflare > Web Analytics. The counter is in `src/layouts/Layout.astro`.
- Colours: `src/styles/theme.css`. Pictures: `public/art`.

The Worker needs these secrets, in `.env` on this computer and through `npx wrangler secret put NAME` once deployed. Never commit them.

- `SUPABASE_SECRET_KEY`: saves orders.
- `RESEND_API_KEY`: sends the order emails.
- `EMAIL_FROM`: the sender, such as `Akuno <orders@YOUR-DOMAIN>`. The domain must be verified in Resend.
- `ORDER_ALERT_EMAIL`: where the shop gets new orders.
