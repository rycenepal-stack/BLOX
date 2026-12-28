import { useSyncExternalStore } from 'react';
import { listings } from '../data/shop-data.ts';
import { canSell } from './build-order.ts';
import { left, useStock } from './stock.ts';

// Only id -> qty is stored, so names and prices always come from shop-data.
// Every page is separate, so the cart lives in localStorage and all components share this store.
const KEY = 'akuno-cart';
const empty: Record<string, number> = {};
const listeners = new Set<() => void>();
let qtys: Record<string, number> | undefined;

function read() {
  if (!qtys) {
    try {
      qtys = JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
    } catch {
      qtys = {}; // corrupted storage
    }
  }
  return qtys!;
}

function write(next: Record<string, number>) {
  qtys = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage blocked: the cart still works on this page
  }
  listeners.forEach((l) => l());
}

const reload = () => {
  qtys = undefined;
  listeners.forEach((l) => l());
};

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    window.addEventListener('storage', reload); // another tab
    window.addEventListener('pageshow', reload); // back button
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener('storage', reload);
      window.removeEventListener('pageshow', reload);
    }
  };
}

export const setQty = (id: string, qty: number) => write({ ...read(), [id]: Math.min(left(id), Math.max(0, qty)) });
export const addItem = (id: string, qty = 1) => setQty(id, (read()[id] ?? 0) + qty);
export const clearCart = () => write({});

export function useCart() {
  const saved = useSyncExternalStore(subscribe, read, () => empty);
  const stock = useStock();
  // Packs in the cart share one Robux total, so each pack can only use what the others leave.
  const robux = listings.reduce((sum, p) => sum + (p.robux ?? 0) * (saved[p.id] ?? 0), 0);
  const items = listings.flatMap((p) =>
    p.price && saved[p.id] > 0 ? [{ ...p, price: p.price, qty: saved[p.id], left: canSell(p, stock, p.robux && robux - p.robux * saved[p.id]) }] : []
  );
  return {
    items,
    short: items.some((l) => l.qty > l.left),
    totalCount: items.reduce((sum, l) => sum + l.qty, 0),
    subtotal: items.reduce((sum, l) => sum + l.price * l.qty, 0),
  };
}
