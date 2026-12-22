import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Art, NodeCard, ProductGrid, ProductRows } from '../components/Cards';
import { BuyBox } from '../components/CartControls';
import { hrefOf, isOpen, Listing, listings, listingsUnder, Node, rs, trails } from '../shop/shop-data';
import './path.css';

type Props = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  [...trails.map(hrefOf), ...listings.map((l) => l.href)].map((href) => ({ path: href.slice(1).split('/') }));

async function resolve({ params }: Props) {
  const href = '/' + (await params).path.join('/');
  return { item: listings.find((l) => l.href === href), trail: trails.find((t) => hrefOf(t) === href) };
}

export async function generateMetadata(props: Props) {
  const { item, trail } = await resolve(props);
  return { title: item?.name ?? trail?.at(-1)?.name };
}

export default async function Page(props: Props) {
  const { item, trail } = await resolve(props);
  if (item) return <ItemPage item={item} />;
  if (trail) return <NodePage trail={trail} />;
  notFound();
}

function Crumbs({ trail }: { trail: Node[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {trail.map((n, i) => (
        <Fragment key={n.slug}><span aria-hidden="true">/</span><Link href={hrefOf(trail.slice(0, i + 1))}>{n.name}</Link></Fragment>
      ))}
    </nav>
  );
}

function NodePage({ trail }: { trail: Node[] }) {
  const node = trail.at(-1)!;
  const children = (node.children ?? []).map((c) => [...trail, c]);
  // Whole games without prices still show their packs; only empty shops are tucked away.
  const shown = children.filter((t) => listingsUnder(t).length > 0);
  const empty = children.filter((t) => listingsUnder(t).length === 0);
  const items = node.products ? listingsUnder(trail) : [];
  const groups = [...new Set(items.map((l) => l.group))];

  return (
    <div className="wrap">
      <Crumbs trail={trail.slice(0, -1)} />
      <header className="node-head">
        <div>
          <h1>{node.name}</h1>
          <p className="muted">{node.blurb}</p>
        </div>
        {items.length > 0 && <Art name={node.art} />}
      </header>

      {shown.length > 0 && <div className="node-grid">{shown.map((t) => <NodeCard key={hrefOf(t)} trail={t} />)}</div>}

      {empty.length > 0 && (shown.length > 0 ? (
        <section className="group">
          <h2>Opening later</h2>
          <ul className="later">{empty.map((t) => <li key={hrefOf(t)}><Link href={hrefOf(t)}>{t.at(-1)!.name}</Link></li>)}</ul>
        </section>
      ) : <Empty />)}

      {node.products && items.length === 0 && <Empty />}
      {items.length > 0 && !isOpen(trail) && <p className="note">We are still setting prices for {trail[0].name}. You can’t order these yet.</p>}
      {groups.map((g) => {
        const list = items.filter((l) => l.group === g);
        return (
          <section key={g ?? 'all'} className="group">
            {g && <h2>{g}</h2>}
            {list[0].art ? <ProductGrid items={list} /> : <ProductRows items={list} />}
          </section>
        );
      })}
    </div>
  );
}

const Empty = () => <p className="note">Nothing on sale here yet. <Link href="/roblox/blox-fruits">See Blox Fruits instead</Link></p>;

function ItemPage({ item }: { item: Listing }) {
  const category = item.trail.at(-1)!;
  const more = listingsUnder(item.trail).filter((l) => l.group === item.group && l.id !== item.id).slice(0, 6);
  return (
    <div className="wrap">
      <Crumbs trail={item.trail} />
      <div className="item">
        <div className="item-art"><Art name={item.art ?? category.art} /></div>
        <div className="item-info">
          <h1>{item.name}</h1>
          <p className="item-price">{item.price ? rs(item.price) : 'Price coming soon'}</p>
          {item.soldOut ? <p className="note">Out of stock right now.</p> : item.price ? <BuyBox id={item.id} name={item.name} /> : null}
          <dl>
            <dt>Type</dt><dd>{item.group ? `${item.group}, ` : ''}{category.name}</dd>
            <dt>Game</dt><dd>{(item.trail.at(-2) ?? category).name}</dd>
            <dt>We need</dt><dd>Your {item.trail[0].idLabel}</dd>
            <dt>Payment</dt><dd>eSewa, after we confirm stock</dd>
          </dl>
        </div>
      </div>
      {more.length > 0 && (
        <section className="group">
          <h2>More {item.group ? item.group.toLowerCase() + ' fruits' : category.name.toLowerCase()}</h2>
          {more[0].art ? <ProductGrid items={more} /> : <ProductRows items={more} />}
        </section>
      )}
    </div>
  );
}
