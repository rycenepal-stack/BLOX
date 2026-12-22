'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './cartBar.css';
import { useCart } from '../context/CartContext';
import { rs } from '../shop/shop-data';

export default function CartBar() {
  const { totalCount, subtotal } = useCart();
  const pathname = usePathname();
  if (!totalCount || pathname === '/cart' || pathname === '/checkout') return null;
  return (
    <Link href="/cart" className="cartbar">
      <span>{totalCount} {totalCount === 1 ? 'item' : 'items'}</span>
      <strong>{rs(subtotal)}</strong>
      <span className="cartbar-go">View cart</span>
    </Link>
  );
}
