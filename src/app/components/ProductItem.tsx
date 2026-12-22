'use client';

import './productItem.css';
import { useCart } from '../context/CartContext';
import { rs, Product, Section } from '../shop/shop-data';

export function QtyStepper({ id, name }: { id: string; name: string }) {
  const { items, setQty } = useCart();
  const qty = items.find((l) => l.id === id)?.qty ?? 0;
  return (
    <span className="stepper">
      <button type="button" aria-label={`Remove one ${name}`} onClick={() => setQty(id, qty - 1)}>−</button>
      <b aria-live="polite">{qty}</b>
      <button type="button" aria-label={`Add one ${name}`} onClick={() => setQty(id, qty + 1)}>+</button>
    </span>
  );
}

export default function ProductItem({ product, layout }: { product: Product; layout: Section['layout'] }) {
  const { items, addItem } = useCart();
  const inCart = items.some((l) => l.id === product.id);
  const canBuy = product.price && !product.soldOut;
  // Packs are named "<amount> <unit>": show the amount big.
  const [amount, ...unit] = product.name.split(' ');

  return (
    <li className={`item item--${layout}`} data-off={canBuy ? undefined : ''} data-in={inCart ? '' : undefined}>
      {product.icon && <span className="item-icon" aria-hidden="true">{product.icon}</span>}
      <span className="item-name">
        {layout === 'pack' ? <><b>{amount}</b> {unit.join(' ')}</> : product.name}
      </span>
      <span className="item-price">{product.price ? rs(product.price) : 'Price soon'}</span>
      {inCart ? (
        <QtyStepper id={product.id} name={product.name} />
      ) : canBuy ? (
        <button type="button" className="item-add" aria-label={`Add ${product.name}`} onClick={() => addItem(product.id)}>Add</button>
      ) : product.soldOut ? (
        <span className="item-out">Out of stock</span>
      ) : null}
    </li>
  );
}
