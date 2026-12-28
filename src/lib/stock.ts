import { useSyncExternalStore } from 'react';
import { MAX_QTY } from './build-order.ts';

// id -> how many are left. A product that is not listed here is not counted and always sells.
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

export const left = (id: string, from = stock) => Math.min(MAX_QTY, from[id] ?? MAX_QTY);
export const useStock = () => useSyncExternalStore(subscribeStock, () => stock, () => none);
