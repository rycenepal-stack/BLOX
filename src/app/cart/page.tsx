'use client';

import Link from 'next/link';
import { Stepper } from '../components/CartControls';
import { Art } from '../components/Cards';
import { useCart } from '../context/CartContext';
import { rs } from '../shop/shop-data';
import './cart.css';

export default function CartPage() {
  const { items, setQty, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="wrap order">
        <h1>Your cart is empty</h1>
        <Link href="/" className="btn">Browse games</Link>
      </div>
    );
  }

  return (
    <div className="wrap order">
      <h1>Your cart</h1>
      <ul className="order-lines">
        {items.map((l) => (
          <li key={l.id}>
            <Art name={l.art ?? l.trail.at(-1)!.art} />
            <span className="order-name"><Link href={l.href}>{l.name}</Link><small className="muted">{l.trail.slice(-2).map((n) => n.name).join(', ')}</small></span>
            <Stepper qty={l.qty} name={l.name} onChange={(q) => setQty(l.id, q)} />
            <strong>{rs(l.price * l.qty)}</strong>
          </li>
        ))}
      </ul>
      <p className="order-total">Total <span>{rs(subtotal)}</span></p>
      <Link href="/checkout" className="btn">Go to checkout</Link>
    </div>
  );
}
