'use client';

import Link from 'next/link';
import { QtyStepper } from '../components/ProductItem';
import { useCart } from '../context/CartContext';
import { rs } from '../shop/shop-data';
import './cart.css';

export default function CartPage() {
  const { items, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="wrap order">
        <h1>Your cart is empty</h1>
        <Link href="/" className="block-btn">Pick a game</Link>
      </div>
    );
  }

  return (
    <div className="wrap order">
      <h1>Your cart</h1>
      <ul className="order-lines">
        {items.map((l) => (
          <li key={l.id} data-theme={l.game.theme}>
            <span className="order-name"><b>{l.name}</b><small className="soft">{l.game.name}, {l.section}</small></span>
            <QtyStepper id={l.id} name={l.name} />
            <strong>{rs(l.price * l.qty)}</strong>
          </li>
        ))}
      </ul>
      <p className="order-total">Total <span>{rs(subtotal)}</span></p>
      <Link href="/checkout" className="block-btn">Go to checkout</Link>
    </div>
  );
}
