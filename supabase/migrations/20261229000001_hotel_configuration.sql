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
