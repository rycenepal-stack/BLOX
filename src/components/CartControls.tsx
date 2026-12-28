import { useState } from 'react';
import { addItem, useCart } from '../lib/cart.ts';
import { left, useStock } from '../lib/stock.ts';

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
  const { items } = useCart();
  const stock = useStock();
  const qty = items.find((l) => l.id === id)?.qty;
  if (left(id, stock) <= 0) return <span className="muted">Out of stock</span>;
  return (
    <button type="button" className="btn btn--quiet btn--small" aria-label={`Add ${name}`} onClick={() => addItem(id)}>
      {qty ? `${qty} in cart` : 'Add'}
    </button>
  );
}

export function BuyBox({ id, name }: { id: string; name: string }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const max = left(id, useStock());
  if (max <= 0) return <p className="note">Out of stock right now.</p>;
  return (
    <div className="buybox">
      <Stepper qty={qty} name={name} onChange={(q) => { setQty(Math.min(max, Math.max(1, q))); setAdded(false); }} />
      <button type="button" className="btn" onClick={() => { addItem(id, qty); setAdded(true); }}>{added ? 'Added to cart' : 'Add to cart'}</button>
      <button type="button" className="btn btn--quiet" onClick={() => { if (!added) addItem(id, qty); setAdded(true); location.assign('/checkout'); }}>Buy now</button>
    </div>
  );
}

export function CartCount() {
  const { totalCount } = useCart();
  return totalCount > 0 && <b>{totalCount}</b>;
}
