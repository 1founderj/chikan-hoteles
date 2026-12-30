-- Confirmed hotel address.
update public.hotel_settings
set address = 'C. la Merced 514, Arequipa 04001',
    updated_at = now()
where id = 'hotel';
