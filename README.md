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

## Identidad visual

- Paleta oficial: Terracota `#A84A45` (alterno `#B4534E`), Gris perla `#E8E8E8`, Blanco roto `#F5F3F0`, Ocre dorado `#C99A5B` y Carbón `#2B2B2B`.
- Tipografía: **IM Fell English SC** para títulos y **Montserrat** (400, 600, 700) para textos y UI.
- Logos: `chikan-logo-dia.webp` (terracota sobre fondos claros), `chikan-logo-noche.webp` (ocre sobre fondos oscuros) y `chikan-logo-blanco.webp` (blanco roto sobre terracota). Ancho mínimo: 120 px; no deformar ni recolorear fuera de las variantes aprobadas.
- Slogan: «Vive la experiencia Chikan Hoteles». Voz sugerida: «Te esperamos en el corazón de Arequipa».
- Contacto: Calle La Merced 514–516, Arequipa, Perú · fijo (054) 40540 · móviles +51 992 486 312 / +51 958 344 910 · chikanhoteles.com.

## Pagos y reservas directas

- En localhost, mientras no haya Supabase configurado, la reserva de habitaciones funciona de punta a punta en **modo de prueba**: disponibilidad, retención de 15 minutos, formulario de tarjeta y confirmación inmediata sin cargo real ni WhatsApp.
- Al pulsar «Reservar esta habitación» en la Superior, Doble, Estándar o Individual, la búsqueda conserva esa habitación elegida: al indicar las fechas se muestra solo esa habitación y se abre directamente el formulario de datos del huésped. Si no hay cupo, se avisa y se ofrecen las demás.
- La Habitación Familiar es la única con otro formato: su ficha muestra un mensaje destacado y un formulario que abre WhatsApp para consultar y confirmar (el hotel tiene pocas unidades familiares). No aparece en la disponibilidad de pago en línea y el servidor rechaza cualquier retención suya.
- Terraza: la reserva con servicio del hotel tiene horario de 09:00 a 22:00 (máximo 5 horas por reserva), aforo máximo de 40 personas, 1 drink de cortesía por persona y café, tés y agua caliente. La entrada es gratuita si el cliente consume del bar (el consumo se paga aparte); si trae su propia bebida paga entrada: S/ 20 por persona de 1 a 4 personas y S/ 15 por persona de 5 a 40, calculada automáticamente en el formulario. El formulario ofrece además la opción «Reservar apenas el espacio» (traes tu propia comida y bebidas), que deriva directamente a WhatsApp en lugar del pago en línea.
- Con Supabase configurado, al confirmarse una reserva queda registrada en la tabla `bookings` (visible en el panel) y, si Resend está configurado, el hotel recibe un aviso por correo con el código, la habitación, las fechas y los datos del huésped. En la vista previa local la reserva vive en memoria del servidor y se reinicia al reiniciarlo.
- El cobro con tarjeta real permanece pendiente de conectar Izipay/Culqi; `PAYMENT_DEMO=1` permite probar la confirmación de reservas con Supabase (marcadas como pago de prueba) antes de tener las credenciales de la pasarela. No uses `PAYMENT_DEMO=1` en producción real.
- El visor de fotos (`src/components/hotel/photo-lightbox.tsx`) permite hacer clic en las imágenes, pasar de una a otra con botones, teclado o deslizando en móvil, tanto en la galería general como en la ficha de cada habitación.

## Estado actual

- Web bilingüe, panel, roles, retenciones y lógica de disponibilidad implementados.
- 5 habitaciones confirmadas (Superior, Doble, Estándar, Individual y Familiar) con tarifas, camas y servicios. La Habitación Doble usa las 6 fotos nuevas (3 de habitación y 3 de baño), la Habitación Familiar usa sus 6 fotos nuevas, la Sala de Convenciones usa las 5 fotos nuevas con mobiliario (se retiraron las 8 del salón vacío sin sillas) y la Terraza quedó con 8 fotos nuevas curadas en lugar de las 24 anteriores (la portada es la de piscina y terraza). En total hay 109 fotos preparadas para importar desde el panel. Las tarifas incluyen IGV + impuestos.
- Paseos: ficha con galería, formulario de reserva por pasos y tabla `tour_reservations`; el pago llega hasta el formulario de tarjeta y queda pendiente de la integración con Izipay/Culqi y de las tarifas.
- Eventos y terraza: reserva en línea por pasos y tabla `experience_reservations`; las reservas ya no se envían por correo y se ven en el panel. El cargo con tarjeta queda pendiente de la pasarela.
- Pendiente: datos reales y tarifas del hotel, integración de Izipay y Culqi, iCal, GA4 y publicación del dominio.
