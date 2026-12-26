import { useState, type FormEvent } from 'react';
import { clearCart, useCart } from '../lib/cart.ts';
import { catalog, rs } from '../data/shop-data.ts';

export default function Checkout() {
  const { items, subtotal } = useCart();
  const [form, setForm] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState<{ id: number; total: number } | null>(null);

  if (placed) {
    return (
      <div className="wrap order">
        <h1>Order #{placed.id} received</h1>
        <p>Total: {rs(placed.total)}. Keep your order number. We are emailing you a copy.</p>
        <p className="muted">Do not pay yet. We check stock first, then message you with payment details. We never ask for your password.</p>
        <a href="/" className="btn">Browse the shop</a>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="wrap order">
        <h1>Nothing to check out</h1>
        <a href="/" className="btn">Browse the shop</a>
      </div>
    );
  }

  // One account field per game in the cart. Blox Fruits uses Roblox's.
  const accounts = catalog.filter((g) => items.some((l) => l.trail[0] === g));
  const fields: { key: string; label: string; type?: string }[] = [
    { key: 'name', label: 'Your name' },
    { key: 'contact', label: 'WhatsApp number or Instagram username' },
    { key: 'email', label: 'Email, for your order confirmation', type: 'email' },
    ...accounts.map((g) => ({ key: g.slug, label: g.idLabel ?? g.name })),
  ];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      const { name, contact, email, ...ids } = form;
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, contact, email, accounts: ids, qtys: Object.fromEntries(items.map((l) => [l.id, l.qty])) }),
      });
      const result = await response.json();
      if (!response.ok) setError(result.error);
      else {
        setPlaced(result);
        clearCart();
      }
    } catch {
      setError('We could not reach the shop. Check your connection and try again.');
    }
    setSending(false);
  };

  return (
    <form className="wrap order checkout" onSubmit={submit}>
      <h1>Checkout</h1>
      {fields.map((f) => (
        <label key={f.key}>
          {f.label}
          <input type={f.type} required maxLength={100} value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
        </label>
      ))}
      <ul className="order-lines">
        {items.map((l) => (
          <li key={l.id}><span className="order-name">{l.qty} x {l.name}</span><strong>{rs(l.price * l.qty)}</strong></li>
        ))}
      </ul>
      <p className="order-total">Total <span>{rs(subtotal)}</span></p>
      <button type="submit" className="btn" disabled={sending}>{sending ? 'Placing order' : 'Place order'}</button>
      <p role="status" className="muted">{error || 'You pay after we confirm stock. We never ask for your password.'}</p>
    </form>
  );
}
