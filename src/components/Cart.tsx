import { Stepper } from './CartControls.tsx';
import { setQty, useCart } from '../lib/cart.ts';
import { rs } from '../data/shop-data.ts';

export default function Cart() {
  const { items, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="wrap order">
        <h1>Your cart is empty</h1>
        <a href="/" className="btn">Browse the shop</a>
      </div>
    );
  }

  return (
    <div className="wrap order">
      <h1>Your cart</h1>
      <ul className="order-lines">
        {items.map((l) => (
          <li key={l.id}>
            <img src={`/art/${l.art ?? l.trail.at(-1)!.art}.webp`} alt="" />
            <span className="order-name"><a href={l.href}>{l.name}</a><small className="muted">{l.trail.slice(-2).map((n) => n.name).join(', ')}</small></span>
            <Stepper qty={l.qty} name={l.name} onChange={(q) => setQty(l.id, q)} />
            <strong>{rs(l.price * l.qty)}</strong>
          </li>
        ))}
      </ul>
      <p className="order-total">Total <span>{rs(subtotal)}</span></p>
      <a href="/checkout" className="btn">Go to checkout</a>
    </div>
  );
}
