drop policy if exists "Users create own orders" on public.orders;
drop policy if exists "Users add items to own order" on public.order_items;
revoke insert on public.orders from authenticated;
revoke insert on public.order_items from authenticated;
