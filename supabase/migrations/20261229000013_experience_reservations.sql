-- Online reservations for the event hall and the rooftop.
create table public.experience_reservations (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  service text not null check (service in ('event', 'rooftop')),
  reservation_date date not null,
  people integer not null check (people > 0),
  currency text not null check (currency in ('PEN', 'USD')),
  amount_cents integer check (amount_cents is null or amount_cents >= 0),
  payment_method text not null check (payment_method in ('izipay', 'culqi')),
  status text not null default 'payment_pending' check (status in ('payment_pending', 'confirmed', 'cancelled', 'refunded', 'failed')),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null default '',
  company text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index experience_reservations_created_idx on public.experience_reservations (created_at desc);

alter table public.experience_reservations enable row level security;

create policy "Staff read experience reservations" on public.experience_reservations
  for select to authenticated using ((select public.is_staff()));

create policy "Staff update experience reservations" on public.experience_reservations
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));

grant select, update on public.experience_reservations to authenticated;
grant all on public.experience_reservations to service_role;
