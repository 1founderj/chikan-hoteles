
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
