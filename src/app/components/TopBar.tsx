'use client';

import Link from 'next/link';
import './topBar.css';
import { useCart } from '../context/CartContext';

export default function TopBar() {
  const { totalCount } = useCart();
  return (
    <header className="topbar">
      <Link href="/" className="topbar-logo">BLOX</Link>
      <nav>
        <Link href="/shop">Shop</Link>
        <Link href="/cart">Cart ({totalCount})</Link>
      </nav>
    </header>
  );
}
