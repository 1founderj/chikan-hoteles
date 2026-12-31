-- Chikan Hoteles: esquema completo, permisos, bucket de fotos, invitación de administrador, datos de contacto, dirección, cron, reservas de paseos, reservas de eventos/terraza y catálogo de habitaciones.
-- Para un proyecto Supabase nuevo. Pegar en el editor SQL o aplicar con supabase db push.
-- Si pg_cron no está disponible, elimina el bloque final (cron) y programa /api/cron/expire-holds.

-- ===== 20261229000000_hotel_core_schema.sql =====

-- ---------- Roles ----------
create type public.app_role as enum ('admin', 'reception');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select, insert, delete on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- Admin access requires a session verified with a second factor (aal2).
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_role(auth.uid(), 'admin') and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_role(auth.uid(), 'reception') or public.is_admin()
$$;
revoke execute on function public.is_staff() from public, anon;
grant execute on function public.is_staff() to authenticated, service_role;

create policy "Own roles or admin can read roles" on public.user_roles
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "Admin adds roles" on public.user_roles
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admin removes roles" on public.user_roles
  for delete to authenticated using ((select public.is_admin()));

-- ---------- Staff invites ----------
create table public.staff_invites (
  email text primary key check (email = lower(email)),
  role public.app_role not null,
  created_by uuid,
  created_at timestamptz not null default now()
);
grant select, insert, delete on public.staff_invites to authenticated;
grant all on public.staff_invites to service_role;
alter table public.staff_invites enable row level security;
create policy "Admin reads invites" on public.staff_invites
  for select to authenticated using ((select public.is_admin()));
create policy "Admin creates invites" on public.staff_invites
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admin deletes invites" on public.staff_invites
  for delete to authenticated using ((select public.is_admin()));

-- A signed-in person with a confirmed email takes the role an admin invited that email to.
create or replace function public.claim_staff_invite()
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_email text;
  v_claimed boolean := false;
  v_role public.app_role;
begin
  if auth.uid() is null then return false; end if;
  select lower(u.email) into v_email from auth.users u
   where u.id = auth.uid() and u.email_confirmed_at is not null;
  if v_email is null then return false; end if;
  for v_role in select i.role from public.staff_invites i where i.email = v_email loop
    insert into public.user_roles (user_id, role) values (auth.uid(), v_role)
      on conflict (user_id, role) do nothing;
    v_claimed := true;
  end loop;
  delete from public.staff_invites where email = v_email;
  return v_claimed;
end $$;
revoke execute on function public.claim_staff_invite() from public, anon;
grant execute on function public.claim_staff_invite() to authenticated;

create or replace function public.list_staff()
returns table (user_id uuid, email text, role public.app_role, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'FORBIDDEN'; end if;
  return query
    select r.user_id, u.email::text, r.role, r.created_at
      from public.user_roles r join auth.users u on u.id = r.user_id
     order by r.created_at;
end $$;
revoke execute on function public.list_staff() from public, anon;
grant execute on function public.list_staff() to authenticated;

-- ---------- Room types ----------
create table public.room_types (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name_es text not null,
  name_en text not null,
  description_es text not null default '',
  description_en text not null default '',
  beds_es text not null default '',
  beds_en text not null default '',
  size_m2 numeric(6,1),
  max_guests integer not null default 2 check (max_guests > 0),
  amenities_es text[] not null default '{}',
  amenities_en text[] not null default '{}',
  total_units integer not null default 0 check (total_units >= 0),
  web_units integer not null default 0 check (web_units >= 0),
  base_price_pen_cents integer check (base_price_pen_cents > 0),
  base_price_usd_cents integer check (base_price_usd_cents > 0),
  min_nights integer not null default 1 check (min_nights > 0),
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (web_units <= total_units)
);
grant select on public.room_types to anon;
grant select, insert, update, delete on public.room_types to authenticated;
grant all on public.room_types to service_role;
alter table public.room_types enable row level security;
create policy "Visitors read published room types" on public.room_types
  for select to anon using (is_published);
create policy "Signed-in read published, staff read all" on public.room_types
  for select to authenticated using (is_published or (select public.is_staff()));
create policy "Admin creates room types" on public.room_types
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admin edits room types" on public.room_types
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admin deletes room types" on public.room_types
  for delete to authenticated using ((select public.is_admin()));

-- ---------- Rates by date ----------
create table public.room_rates (
  id uuid primary key default gen_random_uuid(),
  room_type_id uuid not null references public.room_types(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  price_pen_cents integer check (price_pen_cents > 0),
  price_usd_cents integer check (price_usd_cents > 0),
  min_nights integer check (min_nights > 0),
  note text not null default '',
  created_by uuid,
  created_at timestamptz not null default now(),
  check (end_date >= start_date)
);
create index room_rates_type_dates_idx on public.room_rates (room_type_id, start_date, end_date);
grant select on public.room_rates to anon;
grant select, insert, update, delete on public.room_rates to authenticated;
grant all on public.room_rates to service_role;
alter table public.room_rates enable row level security;
create policy "Anyone reads rates" on public.room_rates
  for select to anon, authenticated using (true);
create policy "Admin creates rates" on public.room_rates
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admin edits rates" on public.room_rates
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admin deletes rates" on public.room_rates
  for delete to authenticated using ((select public.is_admin()));

-- ---------- Date blocks ----------
create table public.room_blocks (
  id uuid primary key default gen_random_uuid(),
  room_type_id uuid not null references public.room_types(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  units integer not null default 1 check (units > 0),
  reason text not null default '',
  source text not null default 'manual',
  created_by uuid,
  created_at timestamptz not null default now(),
  check (end_date > start_date)
);
create index room_blocks_type_dates_idx on public.room_blocks (room_type_id, start_date, end_date);
grant select, insert, update, delete on public.room_blocks to authenticated;
grant all on public.room_blocks to service_role;
alter table public.room_blocks enable row level security;
create policy "Staff read blocks" on public.room_blocks
  for select to authenticated using ((select public.is_staff()));
create policy "Staff create blocks" on public.room_blocks
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff edit blocks" on public.room_blocks
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Staff delete blocks" on public.room_blocks
  for delete to authenticated using ((select public.is_staff()));

-- ---------- Bookings ----------
create type public.booking_status as enum
  ('held', 'payment_pending', 'confirmed', 'in_review', 'cancelled', 'refunded', 'expired', 'failed', 'completed', 'no_show');
create type public.booking_source as enum ('web', 'phone', 'desk', 'other');

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  room_type_id uuid not null references public.room_types(id) on delete restrict,
  check_in date not null,
  check_out date not null,
  guests integer not null check (guests > 0),
  units integer not null default 1 check (units > 0),
  status public.booking_status not null,
  source public.booking_source not null,
  first_name text not null,
  last_name text not null,
  email text not null default '',
  phone text not null default '',
  country text not null check (country ~ '^[A-Z]{2}$'),
  locale text not null default 'es',
  currency text check (currency in ('PEN', 'USD')),
  subtotal_pen_cents integer not null,
  tax_pen_cents integer not null,
  total_pen_cents integer not null,
  subtotal_usd_cents integer,
  tax_usd_cents integer,
  total_usd_cents integer,
  nightly jsonb not null default '[]'::jsonb,
  tax_exempt boolean not null default false,
  terms_accepted_at timestamptz,
  tax_notice_accepted_at timestamptz,
  hold_expires_at timestamptz,
  token_hash text,
  notes text not null default '',
  status_note text not null default '',
  paid_cents integer not null default 0 check (paid_cents >= 0),
  payment_method text not null default '',
  created_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  cancelled_at timestamptz,
  check (check_out > check_in)
);
create index bookings_type_dates_idx on public.bookings (room_type_id, check_in, check_out);
create index bookings_status_idx on public.bookings (status);
create index bookings_created_idx on public.bookings (created_at desc, id);
create index bookings_check_in_idx on public.bookings (check_in);
grant select on public.bookings to authenticated;
grant all on public.bookings to service_role;
alter table public.bookings enable row level security;
create policy "Staff read bookings" on public.bookings
  for select to authenticated using ((select public.is_staff()));

create table public.booking_events (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  from_status public.booking_status,
  to_status public.booking_status not null,
  actor uuid,
  note text not null default '',
  created_at timestamptz not null default now()
);
create index booking_events_booking_idx on public.booking_events (booking_id, created_at);
grant select on public.booking_events to authenticated;
grant all on public.booking_events to service_role;
alter table public.booking_events enable row level security;
create policy "Staff read booking events" on public.booking_events
  for select to authenticated using ((select public.is_staff()));

-- Allowed status changes and frozen prices.
create or replace function public.bookings_guard()
returns trigger language plpgsql set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if new.status not in ('held', 'confirmed') then
      raise exception 'INVALID_INITIAL_STATUS';
    end if;
    return new;
  end if;
  new.updated_at := now();
  if new.status is distinct from old.status then
    if not (
      (old.status = 'held' and new.status in ('payment_pending', 'expired')) or
      (old.status = 'payment_pending' and new.status in ('confirmed', 'failed', 'in_review', 'expired')) or
      (old.status = 'confirmed' and new.status in ('cancelled', 'completed', 'no_show')) or
      (old.status = 'in_review' and new.status in ('confirmed', 'refunded')) or
      (old.status = 'cancelled' and new.status = 'refunded') or
      (old.status in ('expired', 'failed') and new.status in ('in_review', 'confirmed'))
    ) then
      raise exception 'INVALID_TRANSITION';
    end if;
    if new.status = 'cancelled' then new.cancelled_at := now(); end if;
  end if;
  if (new.subtotal_pen_cents, new.tax_pen_cents, new.total_pen_cents, new.tax_exempt, new.room_type_id, new.check_in, new.check_out, new.units)
       is distinct from
     (old.subtotal_pen_cents, old.tax_pen_cents, old.total_pen_cents, old.tax_exempt, old.room_type_id, old.check_in, old.check_out, old.units)
     or new.subtotal_usd_cents is distinct from old.subtotal_usd_cents
     or new.tax_usd_cents is distinct from old.tax_usd_cents
     or new.total_usd_cents is distinct from old.total_usd_cents
     or new.code is distinct from old.code then
    raise exception 'BOOKING_FROZEN';
  end if;
  return new;
end $$;
create trigger bookings_guard_trg before insert or update on public.bookings
  for each row execute function public.bookings_guard();

create or replace function public.bookings_log()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into public.booking_events (booking_id, from_status, to_status, actor, note)
    values (new.id, null, new.status, coalesce(auth.uid(), new.created_by), new.status_note);
  elsif new.status is distinct from old.status then
    insert into public.booking_events (booking_id, from_status, to_status, actor, note)
    values (new.id, old.status, new.status, auth.uid(), new.status_note);
  end if;
  return null;
end $$;
revoke execute on function public.bookings_log() from public, anon, authenticated;
create trigger bookings_log_trg after insert or update on public.bookings
  for each row execute function public.bookings_log();

create or replace function public.booking_is_active(p_status public.booking_status, p_hold_expires_at timestamptz)
returns boolean language sql stable set search_path = public as $$
  select p_status in ('confirmed', 'in_review', 'completed')
      or (p_status in ('held', 'payment_pending') and p_hold_expires_at > now())
$$;

-- Free rooms per type for a stay: total and what the website may sell.
create or replace function public.room_availability(p_check_in date, p_check_out date)
returns table (room_type_id uuid, available_total integer, available_web integer)
language sql stable security definer set search_path = public as $$
  with nights as (
    select g::date as d
      from generate_series(p_check_in, p_check_out - 1, interval '1 day') g
     where p_check_out > p_check_in and p_check_out - p_check_in <= 60
  ),
  per as (
    select rt.id,
      rt.total_units
        - coalesce((select sum(b.units) from public.bookings b
                     where b.room_type_id = rt.id and b.check_in <= n.d and b.check_out > n.d
                       and public.booking_is_active(b.status, b.hold_expires_at)), 0)
        - coalesce((select sum(k.units) from public.room_blocks k
                     where k.room_type_id = rt.id and k.start_date <= n.d and k.end_date > n.d), 0) as free_total,
      rt.web_units
        - coalesce((select sum(b.units) from public.bookings b
                     where b.room_type_id = rt.id and b.source = 'web' and b.check_in <= n.d and b.check_out > n.d
                       and public.booking_is_active(b.status, b.hold_expires_at)), 0) as free_web
    from public.room_types rt cross join nights n
  )
  select per.id, greatest(min(per.free_total), 0)::integer,
         greatest(least(min(per.free_total), min(per.free_web)), 0)::integer
    from per group by per.id
$$;
grant execute on function public.room_availability(date, date) to anon, authenticated, service_role;

create or replace function public.expire_stale_holds()
returns integer language plpgsql security definer set search_path = public as $$
declare v_count integer;
begin
  update public.bookings
     set status = 'expired', status_note = 'Bloqueo de 15 minutos vencido'
   where status in ('held', 'payment_pending') and hold_expires_at <= now();
  get diagnostics v_count = row_count;
  return v_count;
end $$;
revoke execute on function public.expire_stale_holds() from public, anon, authenticated;
grant execute on function public.expire_stale_holds() to service_role;

-- Creates a booking only if a room is free. Locks the room type so two
-- simultaneous attempts for the last room cannot both succeed.
create or replace function public.create_booking(
  p_source public.booking_source,
  p_room_type_id uuid,
  p_check_in date,
  p_check_out date,
  p_guests integer,
  p_units integer,
  p_first_name text,
  p_last_name text,
  p_email text,
  p_phone text,
  p_country text,
  p_locale text,
  p_subtotal_pen integer,
  p_tax_pen integer,
  p_total_pen integer,
  p_subtotal_usd integer,
  p_tax_usd integer,
  p_total_usd integer,
  p_nightly jsonb,
  p_tax_exempt boolean,
  p_tax_notice_accepted boolean,
  p_token_hash text,
  p_hold_minutes integer,
  p_actor uuid,
  p_notes text
)
returns table (id uuid, code text, status public.booking_status, hold_expires_at timestamptz)
language plpgsql security definer set search_path = public as $$
declare
  v_rt public.room_types%rowtype;
  v_free_total integer;
  v_free_web integer;
  v_status public.booking_status;
  v_hold timestamptz;
  v_id uuid;
  v_code text;
begin
  perform public.expire_stale_holds();

  select * into v_rt from public.room_types rt where rt.id = p_room_type_id for update;
  if not found then raise exception 'ROOM_NOT_FOUND'; end if;
  if p_check_out <= p_check_in or p_check_out - p_check_in > 60 then raise exception 'INVALID_DATES'; end if;
  if p_guests > v_rt.max_guests * p_units then raise exception 'TOO_MANY_GUESTS'; end if;

  select a.available_total, a.available_web into v_free_total, v_free_web
    from public.room_availability(p_check_in, p_check_out) a where a.room_type_id = p_room_type_id;

  if p_source = 'web' then
    if coalesce(v_free_web, 0) < p_units then raise exception 'NO_AVAILABILITY'; end if;
    v_status := 'held';
    v_hold := now() + make_interval(mins => p_hold_minutes);
  else
    if coalesce(v_free_total, 0) < p_units then raise exception 'NO_AVAILABILITY'; end if;
    v_status := 'confirmed';
    v_hold := null;
  end if;

  v_code := 'CHK-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));

  insert into public.bookings (
    code, room_type_id, check_in, check_out, guests, units, status, source,
    first_name, last_name, email, phone, country, locale,
    subtotal_pen_cents, tax_pen_cents, total_pen_cents,
    subtotal_usd_cents, tax_usd_cents, total_usd_cents,
    nightly, tax_exempt, terms_accepted_at, tax_notice_accepted_at,
    hold_expires_at, token_hash, notes, created_by, status_note
  ) values (
    v_code, p_room_type_id, p_check_in, p_check_out, p_guests, p_units, v_status, p_source,
    p_first_name, p_last_name, p_email, p_phone, p_country, p_locale,
    p_subtotal_pen, p_tax_pen, p_total_pen,
    p_subtotal_usd, p_tax_usd, p_total_usd,
    p_nightly, p_tax_exempt,
    case when p_source = 'web' then now() end,
    case when p_tax_notice_accepted then now() end,
    v_hold, p_token_hash, coalesce(p_notes, ''), p_actor,
    case when p_source = 'web' then 'Reserva iniciada en la web' else 'Reserva registrada por el equipo' end
  ) returning bookings.id into v_id;

  return query select v_id, v_code, v_status, v_hold;
end $$;
revoke execute on function public.create_booking(public.booking_source, uuid, date, date, integer, integer, text, text, text, text, text, text, integer, integer, integer, integer, integer, integer, jsonb, boolean, boolean, text, integer, uuid, text) from public, anon, authenticated;
grant execute on function public.create_booking(public.booking_source, uuid, date, date, integer, integer, text, text, text, text, text, text, integer, integer, integer, integer, integer, integer, jsonb, boolean, boolean, text, integer, uuid, text) to service_role;

-- Staff status changes. Reception cannot mark refunds.
create or replace function public.staff_set_booking_status(p_booking_id uuid, p_status public.booking_status, p_note text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_staff() then raise exception 'FORBIDDEN'; end if;
  if p_status = 'refunded' and not public.is_admin() then raise exception 'FORBIDDEN'; end if;
  if p_status not in ('confirmed', 'cancelled', 'completed', 'no_show', 'refunded') then
    raise exception 'INVALID_TRANSITION';
  end if;
  update public.bookings set status = p_status, status_note = coalesce(p_note, '') where id = p_booking_id;
  if not found then raise exception 'BOOKING_NOT_FOUND'; end if;
end $$;
revoke execute on function public.staff_set_booking_status(uuid, public.booking_status, text) from public, anon;
grant execute on function public.staff_set_booking_status(uuid, public.booking_status, text) to authenticated;

create or replace function public.staff_update_booking(p_booking_id uuid, p_notes text, p_paid_cents integer, p_payment_method text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_staff() then raise exception 'FORBIDDEN'; end if;
  update public.bookings
     set notes = coalesce(p_notes, ''), paid_cents = greatest(coalesce(p_paid_cents, 0), 0),
         payment_method = coalesce(p_payment_method, '')
   where id = p_booking_id;
  if not found then raise exception 'BOOKING_NOT_FOUND'; end if;
end $$;
revoke execute on function public.staff_update_booking(uuid, text, integer, text) from public, anon;
grant execute on function public.staff_update_booking(uuid, text, integer, text) to authenticated;

-- ---------- Terrace and event requests ----------
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('terrace', 'event')),
  name text not null,
  email text not null,
  phone text not null default '',
  company text not null default '',
  event_date date,
  attendees integer check (attendees > 0),
  message text not null default '',
  locale text not null default 'es',
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed')),
  staff_notes text not null default '',
  created_at timestamptz not null default now()
);
create index inquiries_created_idx on public.inquiries (created_at desc, id);
grant select, update on public.inquiries to authenticated;
grant all on public.inquiries to service_role;
alter table public.inquiries enable row level security;
create policy "Staff read inquiries" on public.inquiries
  for select to authenticated using ((select public.is_staff()));
create policy "Staff update inquiries" on public.inquiries
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));

-- ---------- Photos ----------
create table public.photos (
  id uuid primary key default gen_random_uuid(),
  room_type_id uuid references public.room_types(id) on delete cascade,
  area text not null default 'otros' check (area in ('casona', 'habitaciones', 'terraza', 'desayuno', 'eventos', 'otros')),
  storage_path text not null,
  alt_es text not null default '',
  alt_en text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index photos_room_type_idx on public.photos (room_type_id, sort_order);
grant select on public.photos to anon;
grant select, insert, update, delete on public.photos to authenticated;
grant all on public.photos to service_role;
alter table public.photos enable row level security;
create policy "Anyone reads photos" on public.photos
  for select to anon, authenticated using (true);
create policy "Admin adds photos" on public.photos
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admin edits photos" on public.photos
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admin deletes photos" on public.photos
  for delete to authenticated using ((select public.is_admin()));

-- ---------- Marker room types (no price, no inventory) ----------
insert into public.room_types (slug, name_es, name_en, description_es, description_en, sort_order) values
  ('habitacion-1', 'Habitación 1 (nombre por confirmar)', 'Room 1 (name to be confirmed)', 'Descripción por confirmar.', 'Description to be confirmed.', 1),
  ('habitacion-2', 'Habitación 2 (nombre por confirmar)', 'Room 2 (name to be confirmed)', 'Descripción por confirmar.', 'Description to be confirmed.', 2),
  ('habitacion-3', 'Habitación 3 (nombre por confirmar)', 'Room 3 (name to be confirmed)', 'Descripción por confirmar.', 'Description to be confirmed.', 3);

-- ===== 20261229000001_hotel_configuration.sql =====
create table public.hotel_settings (
 id text primary key default 'hotel' check (id = 'hotel'),
 bookings_enabled boolean not null default false,
 tax_exemption_enabled boolean not null default false,
 tax_rate numeric not null default 0.18 check (tax_rate >= 0 and tax_rate <= 1),
 cancellation_es text not null default '', cancellation_en text not null default '',
 terms_es text not null default '', terms_en text not null default '',
 privacy_es text not null default '', privacy_en text not null default '',
 address text not null default '', legal_name text not null default '', ruc text not null default '',
 reception_email text not null default '',
 terrace_es text not null default '', terrace_en text not null default '',
 events_es text not null default '', events_en text not null default '',
 updated_at timestamptz not null default now()
);
grant select on public.hotel_settings to anon;
grant select, update on public.hotel_settings to authenticated;
grant all on public.hotel_settings to service_role;
alter table public.hotel_settings enable row level security;
create policy "Read public hotel settings" on public.hotel_settings for select to anon, authenticated using (true);
create policy "Admin updates hotel settings" on public.hotel_settings for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
insert into public.hotel_settings (id) values ('hotel');
-- Hide reception email from public consumers: only project explicit columns in public reads.
revoke select on public.hotel_settings from anon;
grant select (id,bookings_enabled,tax_exemption_enabled,tax_rate,cancellation_es,cancellation_en,terms_es,terms_en,privacy_es,privacy_en,address,legal_name,ruc,terrace_es,terrace_en,events_es,events_en,updated_at) on public.hotel_settings to anon;

-- ===== 20261229000002_booking_safety_and_holds.sql =====
alter table public.bookings add column workflow_run_id text;
create unique index bookings_token_hash_idx on public.bookings(token_hash) where token_hash is not null and token_hash <> '';
create or replace function public.validate_hold_insert() returns trigger language plpgsql set search_path=public as $$ begin
 if new.source='web' then new.hold_expires_at:=now()+interval '15 minutes'; end if;
 return new; end $$;
create trigger validate_hold_insert_trg before insert on public.bookings for each row execute function public.validate_hold_insert();
create or replace function public.validate_room_block() returns trigger language plpgsql security definer set search_path=public as $$ declare v_free integer; begin
 perform 1 from public.room_types where id=new.room_type_id for update;
 select min(rt.total_units - coalesce((select sum(b.units) from public.bookings b where b.room_type_id=rt.id and b.check_in<=d and b.check_out>d and public.booking_is_active(b.status,b.hold_expires_at)),0) - coalesce((select sum(k.units) from public.room_blocks k where k.room_type_id=rt.id and k.id<>new.id and k.start_date<=d and k.end_date>d),0)) into v_free from public.room_types rt cross join generate_series(new.start_date,new.end_date-1,interval '1 day') d where rt.id=new.room_type_id;
 if coalesce(v_free,0)<new.units then raise exception 'El bloqueo supera el inventario disponible'; end if;
 return new; end $$;
revoke execute on function public.validate_room_block() from public,anon,authenticated;
create trigger validate_room_block_trg before insert or update on public.room_blocks for each row execute function public.validate_room_block();
create or replace function public.staff_set_booking_status(p_booking_id uuid,p_status public.booking_status,p_note text) returns void language plpgsql security definer set search_path=public as $$ begin
 if not public.is_staff() then raise exception 'FORBIDDEN'; end if;
 if p_status not in ('cancelled','completed','no_show') then raise exception 'La confirmación de pagos y los reembolsos requieren la pasarela'; end if;
 update public.bookings set status=p_status,status_note=coalesce(p_note,'') where id=p_booking_id;
 if not found then raise exception 'BOOKING_NOT_FOUND'; end if;
 end $$;
-- This release does not use the sweep to drive expiry: availability already ignores stale holds.
-- Each workflow expires only its own booking.
create or replace function public.cancel_guest_booking(p_id uuid,p_hash text) returns text language plpgsql security definer set search_path=public as $$ declare b public.bookings%rowtype; begin
 select * into b from public.bookings where id=p_id and token_hash=p_hash for update;
 if not found then raise exception 'Enlace inválido'; end if;
 if b.status='cancelled' then return 'cancelled'; end if;
 if b.status='held' then update public.bookings set status='expired',status_note='Retención liberada por el huésped' where id=b.id; return 'expired'; end if;
 if b.status<>'confirmed' then raise exception 'Contacta con recepción para esta reserva'; end if;
 -- Cancellation policy details must be confirmed by the hotel; no automatic cancellation charges are invented.
 raise exception 'Contacta con recepción para aplicar la política de cancelación';
 end $$;
revoke execute on function public.cancel_guest_booking(uuid,text) from public,anon,authenticated;
grant execute on function public.cancel_guest_booking(uuid,text) to service_role;

-- ===== 20261229000003_photos_bucket.sql =====
-- Private bucket for the hotel's original photographs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'photos',
  'photos',
  false,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;

-- ===== 20261229000004_hotel_photos_access.sql =====
create policy "Published hotel photos can be read" on storage.objects for select to anon,authenticated using (bucket_id='photos' and exists(select 1 from public.photos p where p.storage_path=name));
create policy "Admin uploads hotel photos" on storage.objects for insert to authenticated with check(bucket_id='photos' and (select public.is_admin()));
create policy "Admin deletes hotel photos" on storage.objects for delete to authenticated using(bucket_id='photos' and (select public.is_admin()));

-- ===== 20261229000005_inventory_change_guard.sql =====
create or replace function public.guard_inventory_update() returns trigger language plpgsql security definer set search_path=public as $$ declare need_total integer; need_web integer; begin
 if new.total_units=old.total_units and new.web_units=old.web_units then return new; end if;
 with dates as (select generate_series(greatest(b.check_in,(now() at time zone 'America/Lima')::date),b.check_out-1,interval '1 day')::date d from public.bookings b where b.room_type_id=new.id and b.check_out>(now() at time zone 'America/Lima')::date and public.booking_is_active(b.status,b.hold_expires_at) union select generate_series(greatest(k.start_date,(now() at time zone 'America/Lima')::date),k.end_date-1,interval '1 day')::date from public.room_blocks k where k.room_type_id=new.id and k.end_date>(now() at time zone 'America/Lima')::date), needs as (select d,coalesce((select sum(b.units) from public.bookings b where b.room_type_id=new.id and b.check_in<=d and b.check_out>d and public.booking_is_active(b.status,b.hold_expires_at)),0)+coalesce((select sum(k.units) from public.room_blocks k where k.room_type_id=new.id and k.start_date<=d and k.end_date>d),0) total,coalesce((select sum(b.units) from public.bookings b where b.room_type_id=new.id and b.source='web' and b.check_in<=d and b.check_out>d and public.booking_is_active(b.status,b.hold_expires_at)),0) web from dates)
 select coalesce(max(total),0),coalesce(max(web),0) into need_total,need_web from needs;
 if new.total_units<need_total or new.web_units<need_web then raise exception 'El nuevo inventario es menor que las reservas y bloqueos vigentes'; end if;
 return new; end $$;
revoke execute on function public.guard_inventory_update() from public,anon,authenticated;
create trigger guard_inventory_update_trg before update on public.room_types for each row execute function public.guard_inventory_update();

-- ===== 20261229000006_occupancy_calendar.sql =====
create or replace function public.occupancy_calendar(p_month date) returns table(room_type_id uuid,night date,reserved integer,blocked integer,total_units integer,web_units integer) language plpgsql stable security definer set search_path=public as $$ begin
 if not public.is_staff() then raise exception 'FORBIDDEN'; end if;
 return query select r.id,d::date,coalesce((select sum(b.units) from public.bookings b where b.room_type_id=r.id and b.check_in<=d::date and b.check_out>d::date and public.booking_is_active(b.status,b.hold_expires_at)),0)::integer,coalesce((select sum(k.units) from public.room_blocks k where k.room_type_id=r.id and k.start_date<=d::date and k.end_date>d::date),0)::integer,r.total_units,r.web_units from public.room_types r cross join generate_series(date_trunc('month',p_month)::date,(date_trunc('month',p_month)+interval '1 month'-interval '1 day')::date,interval '1 day') d order by r.sort_order,r.id,d;
 end $$;
revoke execute on function public.occupancy_calendar(date) from public,anon;
grant execute on function public.occupancy_calendar(date) to authenticated;

-- ===== 20261229000007_photos_storage_admin_read_only.sql =====
drop policy if exists "Published hotel photos can be read" on storage.objects;
create policy "Admin reads hotel photos" on storage.objects for select to authenticated using (bucket_id = 'photos' and (select public.is_admin()));
-- ===== 20261229000008_seed_admin_invite.sql =====
-- First administrator. Sign up with this email, confirm it, and the panel will claim the invite.
-- Change the email before applying if the hotel uses another address.
insert into public.staff_invites (email, role)
values ('officialfounderjourney@gmail.com', 'admin')
on conflict (email) do nothing;

-- ===== 20261229000009_cron_expire_holds.sql =====
-- Releases expired 15-minute holds once a minute.
-- If pg_cron is not enabled in your Supabase project, enable it in Database > Extensions
-- or remove this migration and call /api/cron/expire-holds from your own scheduler instead.
create extension if not exists pg_cron;

select cron.schedule(
  'chikan-expire-stale-holds',
  '* * * * *',
  $$select public.expire_stale_holds();$$
);

-- ===== 20261229000010_hotel_contact_data.sql =====
-- Confirmed contact and tax data for the hotel.
update public.hotel_settings
set ruc = '20455979545',
    reception_email = 'chikanhoteles@gmail.com',
    updated_at = now()
where id = 'hotel';

-- ===== 20261229000011_tour_reservations.sql =====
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

-- ===== 20261229000012_hotel_address.sql =====
-- Confirmed hotel address.
update public.hotel_settings
set address = 'Calle La Merced 514–516, Arequipa, Perú',
    updated_at = now()
where id = 'hotel';

-- ===== 20261229000013_experience_reservations.sql =====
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

-- ===== 20261229000014_room_catalog.sql =====
-- Replace all provisional room types with the five confirmed room categories.
-- If old room types have bookings, stop instead of deleting booking history.
do $$
begin
  if exists (
    select 1
    from public.bookings b
    join public.room_types r on r.id = b.room_type_id
    where r.slug not in ('superior', 'doble', 'estandar', 'individual', 'familiar')
  ) then
    raise exception 'La migración no puede eliminar habitaciones con reservas existentes. Revisa las reservas antiguas antes de aplicar este cambio.';
  end if;
end $$;

insert into public.room_types (
  slug, name_es, name_en, description_es, description_en,
  beds_es, beds_en, max_guests, amenities_es, amenities_en,
  base_price_pen_cents, base_price_usd_cents, total_units, web_units,
  min_nights, is_published, sort_order
) values
  (
    'superior', 'Habitación Superior', 'Superior Room',
    'Habitación con vistas al patio, baño privado y desayuno incluido. Incluye WiFi, servicio de blancos, secador de pelo, caja fuerte, frigobar, televisión y accesorios de aseo.',
    'Room with patio views, private bathroom and breakfast included. Includes WiFi, linens, hair dryer, safe, minibar, TV and toiletries.',
    'Cama doble', 'Double bed', 2,
    array['WiFi', 'Desayuno', 'Servicios generales', 'Blancos', 'Baño privado', 'Vistas al patio', 'Secador de pelo', 'Caja fuerte', 'Frigobar', 'Televisión', 'Accesorios de aseo'],
    array['WiFi', 'Breakfast', 'General services', 'Linens', 'Private bathroom', 'Patio views', 'Hair dryer', 'Safe', 'Minibar', 'TV', 'Toiletries'],
    19700, null, 1, 1, 1, true, 1
  ),
  (
    'doble', 'Habitación Doble', 'Double Room',
    'Habitación con dos camas, vistas, secador de pelo y armario. Incluye WiFi, desayuno, baño privado, servicio de blancos y servicios generales.',
    'Room with two beds, views, hair dryer and wardrobe. Includes WiFi, breakfast, private bathroom, linens and general services.',
    '2 camas', '2 beds', 2,
    array['WiFi', 'Desayuno', 'Servicios generales', 'Blancos', 'Baño privado', 'Vistas', 'Secador de pelo', 'Armario'],
    array['WiFi', 'Breakfast', 'General services', 'Linens', 'Private bathroom', 'Views', 'Hair dryer', 'Wardrobe'],
    14000, null, 1, 1, 1, true, 2
  ),
  (
    'estandar', 'Habitación Estándar', 'Standard Room',
    'Habitación con cama Queen. Incluye WiFi, desayuno, baño privado, servicio de blancos y servicios generales.',
    'Room with a Queen bed. Includes WiFi, breakfast, private bathroom, linens and general services.',
    'Cama Queen', 'Queen bed', 2,
    array['WiFi', 'Desayuno', 'Servicios generales', 'Blancos', 'Baño privado'],
    array['WiFi', 'Breakfast', 'General services', 'Linens', 'Private bathroom'],
    13700, null, 1, 1, 1, true, 3
  ),
  (
    'individual', 'Habitación Individual', 'Single Room',
    'Habitación individual con baño privado. Incluye WiFi, desayuno, servicio de blancos y servicios generales.',
    'Single room with private bathroom. Includes WiFi, breakfast, linens and general services.',
    'Cama individual', 'Single bed', 1,
    array['WiFi', 'Desayuno', 'Servicios generales', 'Blancos', 'Baño privado'],
    array['WiFi', 'Breakfast', 'General services', 'Linens', 'Private bathroom'],
    11700, null, 1, 1, 1, true, 4
  ),
  (
    'familiar', 'Habitación Familiar', 'Family Room',
    'Habitación familiar con una cama de 2 plazas, dos camas individuales y vistas. Incluye WiFi, desayuno, baño privado, servicio de blancos y servicios generales.',
    'Family room with one double bed, two single beds and views. Includes WiFi, breakfast, private bathroom, linens and general services.',
    '1 cama de 2 plazas + 2 camas individuales', '1 double bed + 2 single beds', 4,
    array['WiFi', 'Desayuno', 'Servicios generales', 'Blancos', 'Baño privado', 'Vistas'],
    array['WiFi', 'Breakfast', 'General services', 'Linens', 'Private bathroom', 'Views'],
    20000, null, 1, 1, 1, true, 5
  )
on conflict (slug) do update set
  name_es = excluded.name_es,
  name_en = excluded.name_en,
  description_es = excluded.description_es,
  description_en = excluded.description_en,
  beds_es = excluded.beds_es,
  beds_en = excluded.beds_en,
  max_guests = excluded.max_guests,
  amenities_es = excluded.amenities_es,
  amenities_en = excluded.amenities_en,
  base_price_pen_cents = excluded.base_price_pen_cents,
  base_price_usd_cents = excluded.base_price_usd_cents,
  total_units = excluded.total_units,
  web_units = excluded.web_units,
  min_nights = excluded.min_nights,
  is_published = excluded.is_published,
  sort_order = excluded.sort_order,
  updated_at = now();

-- Reassign photos from the old provisional rooms used for each new category.
update public.photos p
set room_type_id = n.id
from public.room_types o, public.room_types n
where p.room_type_id = o.id
  and (
    (o.slug = 'habitacion-1' and n.slug = 'superior') or
    (o.slug = 'habitacion-2' and n.slug = 'doble') or
    (o.slug = 'habitacion-3' and n.slug = 'estandar') or
    (o.slug = 'habitacion-4' and n.slug = 'individual') or
    (o.slug = 'habitacion-18' and n.slug = 'familiar')
  );

-- Keep the rest of the room photos in the gallery, without a room link.
update public.photos p
set room_type_id = null
from public.room_types o
where p.room_type_id = o.id
  and o.slug not in ('superior', 'doble', 'estandar', 'individual', 'familiar');

delete from public.room_types
where slug not in ('superior', 'doble', 'estandar', 'individual', 'familiar');

