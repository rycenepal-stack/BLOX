import { listings } from '../data/shop-data.ts';

// The admin reads this list to know which products can have stock.
export const GET = () =>
  Response.json(listings.filter((l) => l.price).map((l) => ({ id: l.id, name: l.name, section: l.trail.slice(-2).map((n) => n.name).join(', '), art: l.art ?? l.trail.at(-1)!.art, price: l.price, robux: l.robux })));
