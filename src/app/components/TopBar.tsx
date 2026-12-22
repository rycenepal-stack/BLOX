'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './topBar.css';
import { useCart } from '../context/CartContext';
import { games, mainGames } from '../shop/shop-data';

export default function TopBar() {
  const { totalCount } = useCart();
  const pathname = usePathname();
  const current = games.find((g) => pathname === `/shop/${g.slug}`);
  const active = current?.parent ?? current?.slug;
  return (
    <header className="topbar">
      <Link href="/" className="logo" aria-label="BLOX home">
        {mainGames.map((g, i) => <span key={g.slug} data-theme={g.theme}>{'BLOX'[i]}</span>)}
      </Link>
      <nav className="topbar-games" aria-label="Games">
        {mainGames.map((g) => (
          <Link key={g.slug} href={`/shop/${g.slug}`} data-theme={g.theme} aria-current={active === g.slug ? 'page' : undefined}>
            {g.name}
          </Link>
        ))}
      </nav>
      <Link href="/cart" className="topbar-cart">Cart <b>{totalCount}</b></Link>
    </header>
  );
}
