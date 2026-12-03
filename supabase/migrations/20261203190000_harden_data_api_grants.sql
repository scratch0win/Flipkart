-- Tighten Data API privileges after initial schema creation.
revoke all privileges on all tables in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.banners to anon;
grant select, insert, update, delete on public.categories, public.products, public.banners to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.addresses, public.wishlist_items to authenticated;
grant select, update on public.orders to authenticated;
grant select, insert, update, delete on public.order_items to authenticated;

drop policy if exists "Public can view active categories" on public.categories;
create policy "Public can view active categories" on public.categories for select to anon using (is_active);
create policy "Authenticated can view categories" on public.categories for select to authenticated using (is_active or (select public.is_admin()));

drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products" on public.products for select to anon using (is_active);
create policy "Authenticated can view products" on public.products for select to authenticated using (is_active or (select public.is_admin()));

drop policy if exists "Public can view active banners" on public.banners;
create policy "Public can view active banners" on public.banners for select to anon using (is_active);
create policy "Authenticated can view banners" on public.banners for select to authenticated using (is_active or (select public.is_admin()));

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Make future public-schema objects opt-in as well.
alter default privileges for role postgres in schema public
  revoke select, insert, update, delete on tables from anon, authenticated, service_role;
alter default privileges for role postgres in schema public
  revoke execute on functions from anon, authenticated, service_role;
alter default privileges for role postgres in schema public
  revoke usage, select on sequences from anon, authenticated, service_role;
alter default privileges for role postgres in schema public
  revoke execute on functions from public;
