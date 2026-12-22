'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { listings } from '../shop/shop-data';

export type CartLine = (typeof listings)[number] & { price: number; qty: number };

type CartContextType = {
  items: CartLine[];
  setQty: (id: string, qty: number) => void;
  addItem: (id: string, qty?: number) => void;
  totalCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);
const STORAGE_KEY = 'akuno-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  // Only id -> qty is stored, so names and prices always come from shop-data.
  const [qtys, setQtys] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
      setQtys(saved ?? {});
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(qtys));
  }, [qtys, hydrated]);

  const setQty = (id: string, qty: number) => setQtys((prev) => ({ ...prev, [id]: Math.max(0, qty) }));
  const addItem = (id: string, qty = 1) => setQtys((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + qty }));

  const items = listings.flatMap((p) =>
    p.price && !p.soldOut && qtys[p.id] > 0 ? [{ ...p, price: p.price, qty: qtys[p.id] }] : []
  );
  const totalCount = items.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = items.reduce((sum, l) => sum + l.price * l.qty, 0);

  return (
    <CartContext.Provider value={{ items, setQty, addItem, totalCount, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
