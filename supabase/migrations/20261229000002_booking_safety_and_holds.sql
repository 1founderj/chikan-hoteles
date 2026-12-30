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
