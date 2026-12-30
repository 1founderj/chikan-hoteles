-- Reservations for tours (Ruta del Sillar, Campiña, Salinas Aguada Blanca and Colca).
create table public.tour_reservations (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  tour_slug text not null,
  tour_title_es text not null,
  tour_title_en text not null,
  variant_slug text not null default '',
  variant_title_es text not null default '',
  variant_title_en text not null default '',
  tour_date date not null,
  people integer not null check (people > 0),
  currency text not null check (currency in ('PEN', 'USD')),
  amount_cents integer check (amount_cents is null or amount_cents >= 0),
  payment_method text not null check (payment_method in ('izipay', 'culqi')),
  status text not null default 'requested' check (status in ('requested', 'payment_pending', 'confirmed', 'cancelled', 'refunded', 'failed')),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index tour_reservations_created_idx on public.tour_reservations (created_at desc);

alter table public.tour_reservations enable row level security;

create policy "Staff read tour reservations" on public.tour_reservations
  for select to authenticated using ((select public.is_staff()));

create policy "Staff update tour reservations" on public.tour_reservations
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));

grant select, update on public.tour_reservations to authenticated;
grant all on public.tour_reservations to service_role;
