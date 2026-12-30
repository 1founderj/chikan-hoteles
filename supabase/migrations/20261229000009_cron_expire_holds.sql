-- Releases expired 15-minute holds once a minute.
-- If pg_cron is not enabled in your Supabase project, enable it in Database > Extensions
-- or remove this migration and call /api/cron/expire-holds from your own scheduler instead.
create extension if not exists pg_cron;

select cron.schedule(
  'chikan-expire-stale-holds',
  '* * * * *',
  $$select public.expire_stale_holds();$$
);
