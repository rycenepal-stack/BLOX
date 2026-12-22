'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { categories } from '../shop/shop-data';
import './cart.css';

export default function CartPage() {
  const { items, setQty, subtotal } = useCart();

  if (items.length === 0) {
    return <p>Your cart is empty. <Link href="/shop">Continue shopping →</Link></p>;
  }

  return (
    <>
      <h1>Your cart</h1>
      {items.map((l) => (
        <div key={l.id} className="card cart-line">
          <span className="cart-name">{l.name}<br /><small className="muted">{categories.find((c) => c.id === l.category)?.label}</small></span>
          <button type="button" className="btn btn-ghost" aria-label={`Decrease ${l.name}`} onClick={() => setQty(l.id, l.qty - 1)}>−</button>
          <span>{l.qty}</span>
          <button type="button" className="btn btn-ghost" aria-label={`Increase ${l.name}`} onClick={() => setQty(l.id, l.qty + 1)}>+</button>
          <strong>Rs. {(l.price * l.qty).toLocaleString('en-IN')}</strong>
        </div>
      ))}
      <p><strong>Total: Rs. {subtotal.toLocaleString('en-IN')}</strong></p>
      <Link href="/checkout" className="btn">Checkout</Link>
    </>
  );
}
