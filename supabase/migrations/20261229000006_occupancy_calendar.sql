create or replace function public.occupancy_calendar(p_month date) returns table(room_type_id uuid,night date,reserved integer,blocked integer,total_units integer,web_units integer) language plpgsql stable security definer set search_path=public as $$ begin
 if not public.is_staff() then raise exception 'FORBIDDEN'; end if;
 return query select r.id,d::date,coalesce((select sum(b.units) from public.bookings b where b.room_type_id=r.id and b.check_in<=d::date and b.check_out>d::date and public.booking_is_active(b.status,b.hold_expires_at)),0)::integer,coalesce((select sum(k.units) from public.room_blocks k where k.room_type_id=r.id and k.start_date<=d::date and k.end_date>d::date),0)::integer,r.total_units,r.web_units from public.room_types r cross join generate_series(date_trunc('month',p_month)::date,(date_trunc('month',p_month)+interval '1 month'-interval '1 day')::date,interval '1 day') d order by r.sort_order,r.id,d;
 end $$;
revoke execute on function public.occupancy_calendar(date) from public,anon;
grant execute on function public.occupancy_calendar(date) to authenticated;
