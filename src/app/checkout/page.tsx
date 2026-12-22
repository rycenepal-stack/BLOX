'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { useCart } from '../context/CartContext';
import { mainGames, rs } from '../shop/shop-data';
import '../cart/cart.css';
import './checkout.css';

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [form, setForm] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  if (items.length === 0) {
    return (
      <div className="wrap order">
        <h1>Nothing to check out</h1>
        <Link href="/" className="block-btn">Pick a game</Link>
      </div>
    );
  }

  // One account field per game in the cart. Blox Fruits and other children use Roblox's.
  const accounts = mainGames.filter((g) => items.some((l) => (l.game.parent ?? l.game.slug) === g.slug));
  const fields = [{ key: 'name', label: 'Your name' }, ...accounts.map((g) => ({ key: g.slug, label: g.idLabel ?? g.name }))];

  // No backend yet: the customer sends this message to an admin.
  const message = [
    ...fields.map((f) => `${f.label}: ${form[f.key] ?? ''}`),
    ...items.map((l) => `${l.qty} x ${l.name} (${l.game.name}, ${l.section}): ${rs(l.price * l.qty)}`),
    `Total: ${rs(subtotal)}`,
  ].join('\n');

  const copy = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(message);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <form className="wrap order checkout" onSubmit={copy}>
      <h1>Checkout</h1>
      {fields.map((f) => (
        <label key={f.key}>
          {f.label}
          <input required value={form[f.key] ?? ''} onChange={(e) => { setForm({ ...form, [f.key]: e.target.value }); setStatus('idle'); }} />
        </label>
      ))}
      <pre>{message}</pre>
      <button type="submit" className="block-btn">{status === 'copied' ? 'Copied' : 'Copy order message'}</button>
      <p role="status" className="soft">
        {status === 'failed'
          ? 'Your browser blocked copying. Select the message above and copy it.'
          : 'Send it to an admin and wait for a stock check before you pay. We never ask for your password.'}
      </p>
    </form>
  );
}
