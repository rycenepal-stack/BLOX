import Link from 'next/link';
import BlockLetter, { Letter } from './components/BlockLetter';
import ProductItem from './components/ProductItem';
import { games, isOpen, mainGames } from './shop/shop-data';
import './home.css';

const mythical = games.find((g) => g.slug === 'blox-fruits')!.sections[0].products.slice(0, 5);

export default function Home() {
  return (
    <>
      <div className="wrap home-intro">
        <h1>Pick your game</h1>
        <p>Top-ups priced in rupees. We confirm stock first, then you pay by eSewa.</p>
      </div>

      <div className="picker">
        {mainGames.map((g, i) => (
          <Link key={g.slug} href={`/shop/${g.slug}`} className="picker-game" data-theme={g.theme}>
            <BlockLetter letter={'BLOX'[i] as Letter} />
            <span className="picker-name">{g.name}</span>
            <span>{isOpen(g) ? 'Shop now' : 'Prices soon'}</span>
          </Link>
        ))}
      </div>

      <section className="wrap home-fruits" data-theme="fruits">
        <div className="home-head">
          <h2>Mythical perms for Blox Fruits</h2>
          <Link href="/shop/blox-fruits" className="block-btn">See all Blox Fruits</Link>
        </div>
        <ul className="items items--tile">
          {mythical.map((p) => <ProductItem key={p.id} product={p} layout="tile" />)}
        </ul>
      </section>

      <section className="wrap home-steps">
        <h2>How an order works</h2>
        <ol>
          <li><b>Build your cart</b>Add packs, fruits or passes from any game.</li>
          <li><b>Send us the order</b>Checkout writes the message for you to copy.</li>
          <li><b>Pay after we confirm</b>We check stock, then you pay by eSewa.</li>
        </ol>
      </section>
    </>
  );
}
