-- Confirmed hotel address.
update public.hotel_settings
set address = 'Calle La Merced 514–516, Arequipa, Perú',
    updated_at = now()
where id = 'hotel';
