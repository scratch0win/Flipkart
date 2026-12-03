create extension if not exists pgcrypto;

create or replace function public.is_admin()
returns boolean language sql stable
as $$ select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false); $$;

create table public.categories (
 id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique,
 image_url text, sort_order integer not null default 0, is_active boolean not null default true,
 created_at timestamptz not null default now()
);
create table public.products (
 id uuid primary key default gen_random_uuid(), category_id uuid references public.categories(id) on delete set null,
 name text not null, slug text not null unique, description text, image_url text, gallery_urls text[] not null default '{}',
 price numeric(12,2) not null check(price >= 0), compare_at_price numeric(12,2) check(compare_at_price is null or compare_at_price >= price),
 source text not null default 'own' check(source in ('own','flipkart_supply')), sku text unique,
 stock_quantity integer not null default 0 check(stock_quantity >= 0), is_active boolean not null default false,
 is_featured boolean not null default false, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.banners (
 id uuid primary key default gen_random_uuid(), title text not null, subtitle text, image_url text, mobile_image_url text,
 action_label text, action_url text, sort_order integer not null default 0, is_active boolean not null default false,
 created_at timestamptz not null default now()
);
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade, full_name text, phone text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.addresses (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 recipient_name text not null, phone text not null, address_line text not null, landmark text, city text not null,
 state text not null, postal_code text not null, is_default boolean not null default false, created_at timestamptz not null default now()
);
create table public.orders (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete restrict,
 status text not null default 'placed' check(status in ('placed','confirmed','packed','shipped','out_for_delivery','delivered','cancelled')),
 subtotal numeric(12,2) not null check(subtotal >= 0), shipping_name text not null, shipping_phone text not null,
 shipping_address text not null, shipping_city text not null, shipping_state text not null, shipping_postal_code text not null,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.order_items (
 id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade,
 product_id uuid references public.products(id) on delete set null, product_name text not null, product_image_url text,
 unit_price numeric(12,2) not null check(unit_price >= 0), quantity integer not null check(quantity > 0),
 created_at timestamptz not null default now()
);
create table public.wishlist_items (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 product_id uuid not null references public.products(id) on delete cascade, created_at timestamptz not null default now(),
 unique(user_id, product_id)
);

create index products_active_category_idx on public.products(is_active, category_id);
create index products_featured_idx on public.products(is_featured) where is_active;
create index addresses_user_idx on public.addresses(user_id);
create index orders_user_created_idx on public.orders(user_id, created_at desc);
create index order_items_order_idx on public.order_items(order_id);
create index wishlist_user_idx on public.wishlist_items(user_id);

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.banners enable row level security;
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.wishlist_items enable row level security;

create policy "Public can view active categories" on public.categories for select to anon, authenticated using (is_active or (select public.is_admin()));
create policy "Admins manage categories" on public.categories for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Public can view active products" on public.products for select to anon, authenticated using (is_active or (select public.is_admin()));
create policy "Admins manage products" on public.products for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Public can view active banners" on public.banners for select to anon, authenticated using (is_active or (select public.is_admin()));
create policy "Admins manage banners" on public.banners for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Users view own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id or (select public.is_admin()));
create policy "Users insert own profile" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "Users update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id or (select public.is_admin())) with check ((select auth.uid()) = id or (select public.is_admin()));
create policy "Users manage own addresses" on public.addresses for all to authenticated using ((select auth.uid()) = user_id or (select public.is_admin())) with check ((select auth.uid()) = user_id or (select public.is_admin()));
create policy "Users view own orders" on public.orders for select to authenticated using ((select auth.uid()) = user_id or (select public.is_admin()));
create policy "Users create own orders" on public.orders for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Admins update orders" on public.orders for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Users view own order items" on public.order_items for select to authenticated using (exists(select 1 from public.orders o where o.id = order_id and (o.user_id = (select auth.uid()) or (select public.is_admin()))));
create policy "Users add items to own order" on public.order_items for insert to authenticated with check (exists(select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid())));
create policy "Admins manage order items" on public.order_items for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Users manage own wishlist" on public.wishlist_items for all to authenticated using ((select auth.uid()) = user_id or (select public.is_admin())) with check ((select auth.uid()) = user_id or (select public.is_admin()));

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.banners to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.addresses, public.wishlist_items to authenticated;
grant select, insert, update on public.orders to authenticated;
grant select, insert on public.order_items to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
