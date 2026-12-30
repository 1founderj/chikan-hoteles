-- Confirmed contact and tax data for the hotel.
update public.hotel_settings
set ruc = '20455979545',
    reception_email = 'chikanhoteles@gmail.com',
    updated_at = now()
where id = 'hotel';
