# Chikan — estado y pendientes

## Comprobado
- [x] Fase 1: páginas ES/EN, habitaciones y detalle, terraza, eventos, galería, contacto y legales; navegación móvil; logos originales día/noche.
- [x] Roles protegidos y panel con reservas manuales, calendario mensual, tarifas, inventario, bloqueos, solicitudes y descarga CSV; esquema SQL propio en `supabase/migrations`.
- [x] Dos solicitudes simultáneas por la última habitación: una sola confirma. Recepción no puede modificar tarifas (comprobado también contra permisos de datos).
- [x] Retención exacta de 900 segundos; una retención vencida libera el cupo. Enlace privado inválido no muestra datos.
- [x] Formulario de eventos guarda la solicitud en `inquiries` y aparece a recepción; el aviso al dueño usa Resend y requiere configurar `RESEND_API_KEY`, `EMAIL_FROM` y `OWNER_EMAIL`.
- [x] Administrador inicial autorizado: officialfounderjourney@gmail.com. La invitación está en `supabase/migrations/20261229000008_seed_admin_invite.sql`.
- [x] Datos confirmados: dirección C. la Merced 514, Arequipa 04001; RUC 20455979545; correo de recepción chikanhoteles@gmail.com; aforo del salón de eventos de 40 personas.
- [x] Pasarelas definidas: Izipay (cuenta disponible) y Culqi, con montos en soles y dólares. Izipay queda como pasarela por defecto.

## Espera datos o acceso externo
- [ ] Crear el proyecto Supabase propio, aplicar `supabase/migrations` y completar `.env` (URL, claves públicas, clave de servicio y, si se usa, Resend).
- [ ] Importar las 5 habitaciones (Superior, Doble, Estándar, Individual y Familiar) y las 123 fotografías preparadas desde el panel (Fotos → Importar).
- [ ] Paseos, eventos y terraza: confirmar las tarifas y el porcentaje de adelanto; conectar Izipay y Culqi para cobrar las reservas. La ficha, la galería, los formularios por pasos y el registro de reservas ya están implementados; el flujo llega hasta el formulario de tarjeta, pero el cargo aún no se ejecuta.
- [ ] Completar fases 2–3 con ficha real de habitaciones, tarifas PEN/USD, cantidades y políticas confirmadas. La reserva web ya funciona de punta a punta en modo de prueba local (retención + pago simulado + confirmación); en producción se activa al configurar Supabase y las políticas reales.
- [ ] Verificar alta del segundo factor y carga/edición administrativa con la cuenta real: la sesión temporal de prueba no admite registrar un factor. La restricción de acceso sin segundo factor sí está comprobada; no se redujo la seguridad.
- [ ] Probar el flujo de retención iniciado desde la web y su liberación con `pg_cron` o con `/api/cron/expire-holds`. Preparado sin cobros; espera datos reales y publicación.
- [ ] Fase 4: integración y pruebas Izipay en soles y dólares; espera las credenciales de prueba del comercio y la definición de los productos de eventos, rooftop y tours.
- [ ] Fase 5: integración y pruebas de Culqi como segunda pasarela, después de verificar Izipay.
- [ ] Fase 6: correos a huésped y recepción (dominio verificado y correo de recepción); iCal (enlaces de portales); legales (razón social, RUC y políticas); GA4 y consentimiento (identificador real); sitemap y hreflang (dirección pública definitiva).
- [ ] Fase 7: revisión completa de seguridad/rendimiento, dominio, claves reales y pruebas de pago/reembolso. Espera también fotos originales y datos operativos confirmados. Copias de seguridad: base de datos y bucket de fotos por separado.
