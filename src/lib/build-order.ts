import { listings } from '../data/shop-data.ts';

export const MAX_QTY = 99;

// Which stock count a product uses, and how many can be sold from it. No count means it always sells.
export const stockKey = (p: { id: string; robux?: number }) => (p.robux ? 'robux' : p.id);
export const canSell = (p: { id: string; robux?: number }, counts: Record<string, number>, taken = 0) =>
  Math.min(MAX_QTY, Math.max(0, Math.floor(((counts[stockKey(p)] ?? Infinity) - taken) / (p.robux ?? 1))));

export type OrderInput = { name: string; contact: string; email: string; accounts: Record<string, string>; qtys: Record<string, number> };

const text = (v: unknown) => {
  // One line only: a pasted line break could fake extra lines in the shop's email.
  const s = typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '';
  return s.length > 0 && s.length <= 100 ? s : null;
};

// The input comes from the browser, so only ids and quantities are trusted, and prices come from shop-data.
// Returns null when anything is missing or out of range.
export function buildOrder(input: OrderInput) {
  const name = text(input?.name);
  const contact = text(input?.contact);
  const email = text(input?.email);
  const entries = Object.entries(input?.qtys ?? {});
  if (!name || !contact || !email || !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email) || entries.length === 0) return null;

  const items = [];
  const accounts: Record<string, string> = {};
  for (const [id, qty] of entries) {
    const l = listings.find((p) => p.id === id);
    if (!l?.price || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
    const game = l.trail[0];
    const account = text(input.accounts?.[game.slug]);
    if (!account) return null;
    accounts[game.idLabel ?? game.name] = account;
    items.push({ id, name: l.name, section: l.trail.slice(-2).map((n) => n.name).join(', '), qty, price: l.price, ...(l.robux && { robux: l.robux }) });
  }
  return { name, contact, email, accounts, items, total: items.reduce((sum, i) => sum + i.price * i.qty, 0) };
}
