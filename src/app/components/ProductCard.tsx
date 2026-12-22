'use client';

import './productCard.css';
import { useCart } from '../context/CartContext';
import type { Product } from '../shop/shop-data';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, items } = useCart();
  const qty = items.find((l) => l.id === product.id)?.qty;
  return (
    <div className="card product-card">
      <strong>{product.name}</strong>
      <span className="product-card-price">Rs. {product.price.toLocaleString('en-IN')}</span>
      <button type="button" className="btn" disabled={product.soldOut} onClick={() => addItem(product.id)}>
        {product.soldOut ? 'Out of stock' : qty ? `Add more (${qty})` : 'Add to cart'}
      </button>
    </div>
  );
}
