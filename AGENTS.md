## Project architecture

- Use TanStack Start file routes with shared presentation under `src/components/hotel`; each language has crawlable paths, because the hotel requires bilingual SEO.
- Use Supabase (a project owned by the hotel or a self-hosted instance) for persistent hotel data and transactional booking availability; never replace inventory with browser storage, because concurrent reservations must be safe.
- Keep integrations with Izipay and Culqi on the server.
- Treat files whose header says they are automatically generated as generated: change the source or generator, not the generated file.
- Keep secrets in environment variables. Only public keys use the `VITE_` prefix; `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` and `CRON_SECRET` stay server-side.
