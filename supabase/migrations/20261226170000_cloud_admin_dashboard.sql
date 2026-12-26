-- Cloud-managed storefront controls and editable product presentation fields
alter table public.products
  add column if not exists rating numeric(2,1) check (rating is null or (rating >= 0 and rating <= 5)),
  add column if not exists review_count integer not null default 0 check (review_count >= 0);

alter table public.banners add column if not exists slot text;
update public.banners
set slot = case when sort_order = 0 then 'hero' else 'promo_' || sort_order::text end
where slot is null;
create unique index if not exists banners_slot_unique
  on public.banners(slot) where slot is not null;

insert into public.banners(title, subtitle, sort_order, is_active, slot) values
  ('Top campaign banner', 'Main homepage hero image', 0, true, 'hero'),
  ('Promotion 1', 'Homepage promotional slider', 1, true, 'promo_1'),
  ('Promotion 2', 'Homepage promotional slider', 2, true, 'promo_2'),
  ('Promotion 3', 'Homepage promotional slider', 3, true, 'promo_3')
on conflict (slot) where slot is not null do nothing;

insert into public.fk_store_settings(id, payload)
values (true, '{"upi_id":"","upi_name":"","upi_qr_url":""}'::jsonb)
on conflict (id) do nothing;

grant select on public.products, public.banners to anon, authenticated;
