import { NodeCard, ProductGrid } from './components/Cards';
import Link from 'next/link';
import { catalog, listings } from './shop/shop-data';
import './home.css';

const fruits = '/roblox/blox-fruits/permanent-fruits';
const popular = listings.filter((l) => l.href.startsWith(fruits)).slice(0, 6);

export default function Home() {
  return (
    <div className="wrap home">
      <h1>Game top-ups, priced in rupees</h1>
      <div className="node-grid home-games">
        {catalog.map((g) => <NodeCard key={g.slug} trail={[g]} />)}
      </div>

      <section>
        <div className="section-head">
          <h2>Permanent Blox Fruits</h2>
          <Link href={fruits}>See all</Link>
        </div>
        <ProductGrid items={popular} />
      </section>

      <section className="home-how">
        <h2>Ordering</h2>
        <p>Add what you want, then copy your order from checkout and send it to us.</p>
        <p>We check stock and confirm. Only then do you pay, by eSewa.</p>
      </section>
    </div>
  );
}
