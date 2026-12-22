import Link from 'next/link';
import './cards.css';
import { AddButton } from './CartControls';
import { hrefOf, isOpen, Listing, listingsUnder, Node, rs } from '../shop/shop-data';

export const Art = ({ name }: { name: string }) => <img src={`/art/${name}.webp`} alt="" loading="lazy" />;

export function NodeCard({ trail }: { trail: Node[] }) {
  const node = trail.at(-1)!;
  const prices = listingsUnder(trail).flatMap((l) => (l.price && !l.soldOut ? [l.price] : []));
  return (
    <Link href={hrefOf(trail)} className="node-card">
      <span className="node-card-text">
        <h3>{node.name}</h3>
        <span className="muted">{node.blurb}</span>
        <span className="node-card-from">{isOpen(trail) ? `From ${rs(Math.min(...prices))}` : 'Prices coming soon'}</span>
      </span>
      <Art name={node.art} />
    </Link>
  );
}

const status = (l: Listing) => (l.soldOut ? 'Out of stock' : l.price ? null : 'Price coming soon');

export function ProductGrid({ items }: { items: Listing[] }) {
  return (
    <ul className="product-grid">
      {items.map((l) => (
        <li key={l.id} data-off={status(l) ? '' : undefined}>
          <Link href={l.href}>
            <span className="product-art"><Art name={l.art!} /></span>
            <span className="product-name">{l.name}</span>
            <span className="price">{l.price && rs(l.price)}</span>
            {status(l) && <span className="muted">{status(l)}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ProductRows({ items }: { items: Listing[] }) {
  return (
    <ul className="product-rows">
      {items.map((l) => (
        <li key={l.id}>
          <Link href={l.href}>{l.name}</Link>
          <span className={l.price ? 'price' : 'muted'}>{l.price ? rs(l.price) : status(l)}</span>
          {!status(l) && <AddButton id={l.id} name={l.name} />}
        </li>
      ))}
    </ul>
  );
}
