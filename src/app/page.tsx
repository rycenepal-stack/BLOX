import Link from 'next/link';
import { categories } from './shop/shop-data';
import './home.css';

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Robux & Blox Fruits top up</h1>
        <p className="muted">Prices in NPR. Pay with eSewa after we confirm stock.</p>
        <Link href="/shop" className="btn">Shop now</Link>
      </section>
      <div className="home-grid">
        {categories.map((c) => (
          <Link key={c.id} href={`/shop#${c.id}`} className="card">{c.label}</Link>
        ))}
      </div>
    </>
  );
}
