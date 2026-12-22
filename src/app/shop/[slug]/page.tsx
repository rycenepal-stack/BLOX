import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductItem from '../../components/ProductItem';
import { childrenOf, games, isOpen } from '../shop-data';
import './game.css';

export const dynamicParams = false;
export const generateStaticParams = () => games.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: `${games.find((g) => g.slug === slug)?.name} | BLOX` };
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();
  const parent = games.find((g) => g.slug === game.parent);
  const inside = childrenOf(slug);

  return (
    <div data-theme={game.theme}>
      <header className="game-head">
        <div className="wrap">
          {parent && <Link href={`/shop/${parent.slug}`} className="game-back">← {parent.name}</Link>}
          <h1>{game.name}</h1>
          <p>{game.blurb}</p>
        </div>
      </header>

      <nav className="game-nav" aria-label={`${game.name} sections`}>
        <div className="wrap">
          {inside.length > 0 && <a href="#inside">In-game items</a>}
          {game.sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
        </div>
      </nav>

      <div className="wrap">
        {inside.length > 0 && (
          <section id="inside" className="game-section">
            <h2>In-game items</h2>
            <p className="soft">Choose the {game.name} game you play for its passes, items and skins.</p>
            <div className="inside">
              {inside.map((g) => (
                <Link key={g.slug} href={`/shop/${g.slug}`} className="inside-game" data-theme={g.theme} data-open={isOpen(g) ? '' : undefined}>
                  <span className="inside-icon" aria-hidden="true">{g.icon}</span>
                  <b>{g.name}</b>
                  <span>{isOpen(g) ? g.blurb : 'Coming soon'}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {game.sections.map((s) => (
          <section key={s.id} id={s.id} className="game-section">
            <h2>{s.title}</h2>
            {s.products.length > 0 ? (
              <ul className={`items items--${s.layout}`}>
                {s.products.map((p) => <ProductItem key={p.id} product={p} layout={s.layout} />)}
              </ul>
            ) : (
              <p className="game-empty">Nothing on sale here yet.</p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
