# Chikan Hoteles

Sitio web en español e inglés para Chikan Hoteles (Arequipa): habitaciones, terraza, eventos, galería, páginas legales, solicitudes y un panel interno para recepción y administración.

## Tecnología

- TanStack Start, React, TypeScript y Tailwind CSS.
- Supabase propio (o autoalojado) para PostgreSQL, autenticación, almacenamiento y permisos por fila.
- Nitro para el servidor de producción.
- Resend para los avisos por correo.

## Requisitos

- Bun 1.4 o superior (o Node 22+ con npm).
- Un proyecto Supabase propio, o una instalación autoalojada de Supabase.
- Opcional: Supabase CLI para aplicar las migraciones.

## Puesta en marcha

1. Instala las dependencias:

   ```sh
   bun install
   ```

2. Crea o elige tu base de datos Supabase y copia el archivo de variables:

   ```sh
   cp .env.example .env
   ```

   Completa `SUPABASE_URL`, las claves públicas (`VITE_SUPABASE_ANON_KEY` / `SUPABASE_ANON_KEY` o sus equivalentes `publishable`) y `SUPABASE_SERVICE_ROLE_KEY`. La clave de servicio nunca debe llevar el prefijo `VITE_`.

3. Pega el contenido de `supabase/setup.sql` en el editor SQL de Supabase. Es la vía más simple y crea el esquema, los permisos por fila, el bucket privado `photos`, la invitación del administrador y la tarea programada para liberar retenciones.

   Si prefieres aplicar una migración a la vez, están en `supabase/migrations/` y se ejecutan en orden. Con la CLI:

   ```sh
   bunx supabase link --project-ref <project-ref>
   bunx supabase db push --remote --yes
   ```

   Para levantar Supabase en local se necesita Docker.

4. En Supabase, abre **Authentication → URL Configuration** y configura:

   - Site URL: la dirección pública del sitio.
   - Redirect URLs: `http://localhost:8080/reset-password` y la URL equivalente de producción.

5. Arranca el proyecto:

   ```sh
   bun run dev
   ```

   Abre `http://localhost:8080/auth`, crea la cuenta con el correo invitado en `20261229000008_seed_admin_invite.sql`, confirma el correo e inicia sesión. El panel pedirá activar la verificación en dos pasos.

6. En el panel, entra a **Fotos** y pulsa **Importar habitaciones y fotos**. Se crearán o actualizarán las 5 habitaciones y se subirán las 123 fotografías preparadas.

## Correo y tareas programadas

- Los avisos de solicitudes usan Resend. Si faltan `RESEND_API_KEY`, `EMAIL_FROM` u `OWNER_EMAIL`, la solicitud se guarda igualmente y solo no se envía el aviso.
- Las retenciones de 15 minutos se liberan con `pg_cron` (migración `20261229000009_cron_expire_holds.sql`). Si no usas `pg_cron`, puedes llamar cada minuto a `GET /api/cron/expire-holds` con `Authorization: Bearer <CRON_SECRET>` desde tu propio programador.

## Producción

```sh
bun run build
bun run start
```

El servidor por defecto es Node (`node-server`). Si despliegas en otra plataforma, puedes definir `NITRO_PRESET` (por ejemplo `cloudflare-module`) antes de compilar. Configura las mismas variables de `.env.example` en el entorno de producción.

## Despliegue en Vercel

- `vercel.json` deja el framework y el Output Directory en `null` para que Vercel use el Build Output API que Nitro genera en `.vercel/output`.
- El preset de Nitro cambia automáticamente a `vercel` cuando Vercel define `VERCEL=1`; no configures el Output Directory como `dist`.
- Carga las variables de `.env.example` en Vercel (Production y Preview). Sin ellas la web pública usa el catálogo de vista previa, pero el panel, la base de datos y las reservas persistentes no funcionan.

## Estado actual

- Web bilingüe, panel, roles, retenciones y lógica de disponibilidad implementados.
- 5 habitaciones confirmadas (Superior, Doble, Estándar, Individual y Familiar) con tarifas, camas y servicios; 123 fotos preparadas para importar desde el panel. Las tarifas incluyen IGV + impuestos.
- Paseos: ficha con galería, formulario de reserva por pasos y tabla `tour_reservations`; el pago llega hasta el formulario de tarjeta y queda pendiente de la integración con Izipay/Culqi y de las tarifas.
- Eventos y terraza: reserva en línea por pasos y tabla `experience_reservations`; las reservas ya no se envían por correo y se ven en el panel. El cargo con tarjeta queda pendiente de la pasarela.
- Pendiente: datos reales y tarifas del hotel, integración de Izipay y Culqi, iCal, GA4 y publicación del dominio.
