create table public.orders (
  id bigint generated always as identity (start with 1001) primary key,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'paid', 'delivered', 'cancelled')),
  name text not null,
  contact text not null,
  accounts jsonb not null,
  items jsonb not null,
  total integer not null check (total > 0)
);

alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated, service_role;

-- Only the site's server adds orders, so prices cannot be faked from a browser.
grant select, insert on public.orders to service_role;

-- Admins read orders and change the status, nothing else.
grant select, update (status) on public.orders to authenticated;
create policy "admins read orders" on public.orders for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "admins update orders" on public.orders for update to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
