alter table public.products add column if not exists brand text;
comment on column public.products.brand is 'Product brand selected in the admin product form';
