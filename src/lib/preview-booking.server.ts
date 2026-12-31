import { HOTEL_SEED_ROOMS } from './hotel-photo-seed';
import { priceWithTax, stayNights, isWhatsAppOnlyRoom, type Locale } from './hotel';

/**
 * Reservas de vista previa.
 *
 * Solo se usan mientras Supabase no está configurado (por ejemplo en localhost),
 * para que el flujo de reserva y pago pueda probarse de punta a punta. Los datos
 * viven en memoria del servidor y no sustituyen la base de datos transaccional:
 * en producción siempre se usa Supabase.
 */

type PreviewStatus = 'held' | 'payment_pending' | 'confirmed' | 'cancelled' | 'expired';

type PreviewBooking = {
  id: string;
  code: string;
  token_hash: string;
  room_type_id: string;
  check_in: string;
  check_out: string;
  guests: number;
  units: number;
  status: PreviewStatus;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  locale: Locale;
  subtotal_pen_cents: number;
  tax_pen_cents: number;
  total_pen_cents: number;
  subtotal_usd_cents: number | null;
  tax_usd_cents: number | null;
  total_usd_cents: number | null;
  nightly: { date: string; pen: number; usd: number | null }[];
  tax_exempt: boolean;
  hold_expires_at: string | null;
  paid_cents: number;
  payment_method: string;
  created_at: string;
};

type PreviewStore = { __chikanPreviewBookings?: Map<string, PreviewBooking> };

function store() {
  const holder = globalThis as typeof globalThis & PreviewStore;
  return (holder.__chikanPreviewBookings ??= new Map<string, PreviewBooking>());
}

const HOLD_MINUTES = 15;
const TAX_RATE = 0.18;

function nowIso() {
  return new Date().toISOString();
}

function expireOld() {
  const now = Date.now();
  for (const booking of store().values()) {
    if (
      (booking.status === 'held' || booking.status === 'payment_pending') &&
      booking.hold_expires_at &&
      Date.parse(booking.hold_expires_at) <= now
    ) {
      booking.status = 'expired';
    }
  }
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function dateRange(arrival: string, departure: string) {
  const nights = stayNights(arrival, departure);
  const dates: string[] = [];
  for (let i = 0; i < nights; i += 1) {
    dates.push(new Date(Date.parse(`${arrival}T00:00:00Z`) + i * 86400000).toISOString().slice(0, 10));
  }
  return { nights, dates };
}

function isActive(booking: PreviewBooking) {
  if (booking.status === 'confirmed') return true;
  return (
    (booking.status === 'held' || booking.status === 'payment_pending') &&
    Boolean(booking.hold_expires_at) &&
    Date.parse(booking.hold_expires_at as string) > Date.now()
  );
}

function overlappingUnits(room: string, dates: string[], exceptId?: string) {
  let max = 0;
  for (const date of dates) {
    let used = 0;
    for (const booking of store().values()) {
      if (booking.id === exceptId) continue;
      if (booking.room_type_id !== room || !isActive(booking)) continue;
      if (booking.check_in <= date && booking.check_out > date) used += booking.units;
    }
    max = Math.max(max, used);
  }
  return max;
}

function quote(roomTypeId: string, arrival: string, departure: string, guests: number) {
  expireOld();
  const room = HOTEL_SEED_ROOMS.find((item) => item.slug === roomTypeId);
  if (!room) throw new Error('Habitación no disponible.');
  if (isWhatsAppOnlyRoom(room.slug)) throw new Error('La Habitación Familiar se consulta y confirma por WhatsApp porque contamos con pocas unidades familiares.');
  if (room.maxGuests < guests) throw new Error('La habitación no admite esa cantidad de huéspedes.');
  const { nights, dates } = dateRange(arrival, departure);
  const nightly = dates.map((date) => ({ date, pen: room.basePricePenCents, usd: room.basePriceUsdCents }));
  const gross = room.basePricePenCents * nights;
  const exempt = false; // La vista previa mantiene la regla de IGV desactivada.
  const pen = priceWithTax(gross, TAX_RATE, exempt);
  const free = Math.max(room.webUnits - overlappingUnits(room.slug, dates), 0);
  return { room, nights, dates, nightly, pen, usd: null, exempt, free };
}

export function previewMode() {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'] ?? process.env['SUPABASE_ANON_KEY'];
  return !(url && key);
}

export function previewFindRooms(input: { arrival: string; departure: string; guests: number; country: string }) {
  expireOld();
  const { nights } = dateRange(input.arrival, input.departure);
  const rooms = [];
  for (const room of HOTEL_SEED_ROOMS) {
    if (isWhatsAppOnlyRoom(room.slug)) continue;
    if (room.maxGuests < input.guests) continue;
    const q = quote(room.slug, input.arrival, input.departure, input.guests);
    if (q.free < 1) continue;
    rooms.push({
      id: room.slug,
      slug: room.slug,
      name_es: room.nameEs,
      name_en: room.nameEn,
      description_es: room.descriptionEs,
      description_en: room.descriptionEn,
      beds_es: room.bedsEs,
      beds_en: room.bedsEn,
      max_guests: room.maxGuests,
      total_units: room.totalUnits,
      web_units: room.webUnits,
      base_price_pen_cents: room.basePricePenCents,
      base_price_usd_cents: room.basePriceUsdCents,
      min_nights: room.minNights,
      free: q.free,
      nights,
      pen: q.pen,
      usd: q.usd,
      exempt: q.exempt,
    });
  }
  return { rooms, error: '' };
}

export async function previewHold(input: {
  room_type_id: string;
  arrival: string;
  departure: string;
  guests: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  locale: Locale;
  terms: true;
  tax_notice: boolean;
  expected_pen: number;
}) {
  const q = quote(input.room_type_id, input.arrival, input.departure, input.guests);
  if (q.pen.total !== input.expected_pen) throw new Error('La tarifa cambió. Vuelve a buscar disponibilidad.');
  if (q.exempt && !input.tax_notice) throw new Error('Acepta el aviso de validación de la exoneración de IGV.');
  if (q.free < 1) throw new Error('La última habitación ya no está disponible. Busca otras fechas.');

  const id = crypto.randomUUID();
  const token = crypto.randomUUID().replaceAll('-', '') + crypto.randomUUID().replaceAll('-', '');
  const booking: PreviewBooking = {
    id,
    code: `CHK-${id.replaceAll('-', '').slice(0, 8).toUpperCase()}`,
    token_hash: await sha256(token),
    room_type_id: q.room.slug,
    check_in: input.arrival,
    check_out: input.departure,
    guests: input.guests,
    units: 1,
    status: 'held',
    first_name: input.first_name,
    last_name: input.last_name,
    email: input.email,
    phone: input.phone,
    country: input.country,
    locale: input.locale,
    subtotal_pen_cents: q.pen.subtotal,
    tax_pen_cents: q.pen.tax,
    total_pen_cents: q.pen.total,
    subtotal_usd_cents: null,
    tax_usd_cents: null,
    total_usd_cents: null,
    nightly: q.nightly,
    tax_exempt: q.exempt,
    hold_expires_at: new Date(Date.now() + HOLD_MINUTES * 60000).toISOString(),
    paid_cents: 0,
    payment_method: '',
    created_at: nowIso(),
  };
  store().set(id, booking);
  return { id, code: booking.code, token, expires: booking.hold_expires_at };
}

function publicBooking(booking: PreviewBooking) {
  return {
    id: booking.id,
    code: booking.code,
    status: booking.status,
    first_name: booking.first_name,
    last_name: booking.last_name,
    check_in: booking.check_in,
    check_out: booking.check_out,
    guests: booking.guests,
    total_pen_cents: booking.total_pen_cents,
    total_usd_cents: booking.total_usd_cents,
    hold_expires_at: booking.hold_expires_at,
    room_type_id: booking.room_type_id,
    paid_cents: booking.paid_cents,
    payment_method: booking.payment_method,
    preview: true,
    demoPayments: true,
  };
}

export async function previewRead(id: string, token: string) {
  expireOld();
  const hash = await sha256(token);
  const booking = store().get(id);
  if (!booking || booking.token_hash !== hash) return null;
  return publicBooking(booking);
}

export async function previewPay(id: string, token: string, method: 'izipay' | 'culqi') {
  expireOld();
  const hash = await sha256(token);
  const booking = store().get(id);
  if (!booking || booking.token_hash !== hash) throw new Error('Este enlace de reserva no es válido.');
  if (booking.status === 'confirmed') return { booking: publicBooking(booking), demo: true };
  if (booking.status !== 'held' && booking.status !== 'payment_pending') {
    throw new Error('La retención de la habitación venció. Vuelve a buscar disponibilidad.');
  }
  booking.status = 'confirmed';
  booking.paid_cents = booking.total_pen_cents;
  booking.payment_method = method;
  booking.hold_expires_at = null;
  const room = HOTEL_SEED_ROOMS.find((item) => item.slug === booking.room_type_id);
  try {
    const { sendOwnerEmail } = await import('./email.server');
    await sendOwnerEmail({
      subject: `Chikan: nueva reserva confirmada ${booking.code}`,
      replyTo: booking.email,
      idempotencyKey: `booking-${booking.id}-confirmed`,
      text: [
        'Reserva web confirmada (pago en modo de prueba).',
        `Código: ${booking.code}`,
        `Habitación: ${room?.nameEs ?? booking.room_type_id}`,
        `Fechas: ${booking.check_in} → ${booking.check_out}`,
        `Huéspedes: ${booking.guests}`,
        `Cliente: ${booking.first_name} ${booking.last_name}`,
        `Correo: ${booking.email}`,
        `Teléfono: ${booking.phone}`,
        `Total: S/ ${(booking.total_pen_cents / 100).toFixed(2)}`,
        `Pasarela seleccionada: ${method} (sin cargo real)`,
      ].join('\n'),
    });
  } catch (error) {
    console.error('Booking notification failed', error);
  }
  return { booking: publicBooking(booking), demo: true };
}

export async function previewRelease(id: string, token: string) {
  expireOld();
  const hash = await sha256(token);
  const booking = store().get(id);
  if (!booking || booking.token_hash !== hash) throw new Error('No se pudo liberar esta reserva.');
  if (booking.status === 'held' || booking.status === 'payment_pending') booking.status = 'cancelled';
  return { status: booking.status };
}
