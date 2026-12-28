import { useSyncExternalStore } from 'react';
import { listings } from '../data/shop-data.ts';
import { canSell } from './build-order.ts';

// Stock key -> how many are left, see stockKey. What is not listed here is not counted and always sells.
type Stock = Record<string, number>;
const none: Stock = {};
const listeners = new Set<() => void>();
let stock = none;
let loading: Promise<void> | undefined;

async function load() {
  try {
    const response = await fetch('/api/stock');
    if (response.ok) stock = await response.json();
  } catch {
    // Stock could not be read: everything stays orderable.
  }
  listeners.forEach((l) => l());
}

export function subscribeStock(listener: () => void) {
  listeners.add(listener);
  if (!loading) {
    loading = load();
    window.addEventListener('pageshow', (e) => { if (e.persisted) load(); }); // back button
  }
  return () => { listeners.delete(listener); };
}

export const left = (id: string, from = stock) => canSell(listings.find((l) => l.id === id) ?? { id }, from);
export const useStock = () => useSyncExternalStore(subscribeStock, () => stock, () => none);
