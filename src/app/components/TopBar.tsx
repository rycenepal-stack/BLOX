'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './topBar.css';
import { useCart } from '../context/CartContext';
import { catalog } from '../shop/shop-data';

export default function TopBar() {
  const { totalCount } = useCart();
  const root = usePathname().split('/')[1];
  return (
    <header className="topbar">
      <div className="wrap">
        <Link href="/" className="topbar-logo">Akuno</Link>
        <nav aria-label="Games">
          {catalog.map((g) => (
            <Link key={g.slug} href={`/${g.slug}`} aria-current={root === g.slug ? 'true' : undefined}>{g.name}</Link>
          ))}
        </nav>
        <Link href="/cart" className="topbar-cart">Cart{totalCount > 0 && <b>{totalCount}</b>}</Link>
      </div>
    </header>
  );
}
