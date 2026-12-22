'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';

export function Stepper({ qty, name, onChange }: { qty: number; name: string; onChange: (qty: number) => void }) {
  return (
    <span className="stepper">
      <button type="button" aria-label={`One less ${name}`} onClick={() => onChange(qty - 1)}>−</button>
      <b aria-live="polite">{qty}</b>
      <button type="button" aria-label={`One more ${name}`} onClick={() => onChange(qty + 1)}>+</button>
    </span>
  );
}

export function AddButton({ id, name }: { id: string; name: string }) {
  const { items, addItem } = useCart();
  const qty = items.find((l) => l.id === id)?.qty;
  return (
    <button type="button" className="btn btn--quiet btn--small" aria-label={`Add ${name}`} onClick={() => addItem(id)}>
      {qty ? `${qty} in cart` : 'Add'}
    </button>
  );
}

export function BuyBox({ id, name }: { id: string; name: string }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <div className="buybox">
      <Stepper qty={qty} name={name} onChange={(q) => { setQty(Math.max(1, q)); setAdded(false); }} />
      <button type="button" className="btn" onClick={() => { addItem(id, qty); setAdded(true); }}>{added ? 'Added to cart' : 'Add to cart'}</button>
      <button type="button" className="btn btn--quiet" onClick={() => { if (!added) addItem(id, qty); router.push('/checkout'); }}>Buy now</button>
    </div>
  );
}
