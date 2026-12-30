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
