import ProductCard from '../components/ProductCard';
import { categories, products } from './shop-data';
import './shop.css';

export default function ShopPage() {
  return (
    <>
      <p className="shop-note">Stock changes often. Ask an admin before paying.</p>
      <nav className="shop-nav">
        {categories.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="btn btn-ghost">{c.label}</a>
        ))}
      </nav>
      {categories.map((c) => (
        <section key={c.id} id={c.id} className="shop-section">
          <h2>{c.label}</h2>
          <div className="shop-grid">
            {products.filter((p) => p.category === c.id).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
