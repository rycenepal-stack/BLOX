'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { useCart } from '../context/CartContext';
import { categories } from '../shop/shop-data';
import './checkout.css';

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [copied, setCopied] = useState(false);

  if (items.length === 0) {
    return <p>Your cart is empty. <Link href="/shop">Go to shop →</Link></p>;
  }

  // No backend yet: the customer sends this message to an admin.
  const message = [
    `Name: ${name}`,
    `Roblox username: ${username}`,
    ...items.map((l) => `${l.qty} x ${l.name} (${categories.find((c) => c.id === l.category)?.label}) = Rs. ${l.price * l.qty}`),
    `Total: Rs. ${subtotal}`,
  ].join('\n');

  const copy = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false); // clipboard blocked: the text below can be selected by hand
    }
  };

  return (
    <form className="checkout" onSubmit={copy}>
      <h1>Checkout</h1>
      <label>Your name<input required value={name} onChange={(e) => { setName(e.target.value); setCopied(false); }} /></label>
      <label>Roblox username<input required value={username} onChange={(e) => { setUsername(e.target.value); setCopied(false); }} /></label>
      <pre className="card">{message}</pre>
      <button type="submit" className="btn">{copied ? 'Copied ✓' : 'Copy order message'}</button>
      <p className="muted">Send it to an admin. After stock is confirmed, pay via eSewa with your name in the remark. Never share your Roblox password.</p>
    </form>
  );
}
