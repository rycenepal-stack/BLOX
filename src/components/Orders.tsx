import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';
import { rs } from '../data/shop-data.ts';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../lib/supabase-project.ts';

type Order = {
  id: number;
  created_at: string;
  status: string;
  name: string;
  contact: string;
  accounts: Record<string, string>;
  items: { id: string; name: string; section: string; qty: number; price: number }[];
  total: number;
};

const STATUSES = ['new', 'paid', 'delivered', 'cancelled'];
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export default function Orders() {
  const [user, setUser] = useState<string | null>();
  const [isAdmin, setIsAdmin] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('');

  // shortcut: shows the latest 200 orders, add paging when the shop passes that.
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('orders').select('*').order('id', { ascending: false }).limit(200);
    if (data) setOrders(data);
    setMessage(error ? `Could not load orders: ${error.message}` : '');
  }, []);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user.id ?? null);
      setIsAdmin(session?.user.app_metadata.role === 'admin');
      if (!session) setOrders([]);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user && isAdmin) load();
  }, [user, isAdmin, load]);

  const signIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: String(form.get('email')), password: String(form.get('password')) });
    setMessage(error?.message ?? '');
  };

  const setStatus = async (id: number, status: string) => {
    const { data, error } = await supabase.from('orders').update({ status }).eq('id', id).select('id');
    if (error || !data.length) return setMessage(`Order #${id} was not updated${error ? `: ${error.message}` : '.'}`);
    setMessage('');
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  if (user === undefined) return <div className="wrap order"><h1>Orders</h1></div>;

  if (!user) {
    return (
      <form className="wrap order checkout" onSubmit={signIn}>
        <h1>Admin sign in</h1>
        <label>Email<input name="email" type="email" autoComplete="username" required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        <button type="submit" className="btn">Sign in</button>
        <p role="status" className="muted">{message}</p>
      </form>
    );
  }

  return (
    <div className="wrap order">
      <h1>Orders</h1>
      <div className="admin-actions">
        {isAdmin && <button type="button" className="btn btn--small" onClick={load}>Refresh</button>}
        <button type="button" className="btn btn--quiet btn--small" onClick={() => supabase.auth.signOut()}>Sign out</button>
      </div>
      <p role="status" className="muted">{message || (!isAdmin ? 'This account is not an admin.' : orders.length === 0 ? 'No orders yet.' : '')}</p>
      <ul className="admin-orders">
        {orders.map((o) => (
          <li key={o.id}>
            <div className="admin-head">
              <h2>#{o.id}</h2>
              <span className="muted">{new Date(o.created_at).toLocaleString('en-GB', { timeZone: 'Asia/Kathmandu', dateStyle: 'medium', timeStyle: 'short' })}</span>
              <select aria-label={`Status of order ${o.id}`} value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}>
                {STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
            <p>{o.name}, {o.contact}</p>
            {Object.entries(o.accounts).map(([label, value]) => <p key={label}><span className="muted">{label}:</span> {value}</p>)}
            <ul>
              {o.items.map((i) => <li key={i.id}>{i.qty} x {i.name} <span className="muted">({i.section})</span> {rs(i.price * i.qty)}</li>)}
            </ul>
            <strong>{rs(o.total)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
