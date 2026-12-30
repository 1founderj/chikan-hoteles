import { getTour } from './tours';

export type TourReservationInput = {
  tourSlug: string;
  variantSlug: string;
  date: string;
  people: number;
  currency: 'PEN' | 'USD';
  paymentMethod: 'izipay' | 'culqi';
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type TourReservationResult = {
  code: string;
  status: 'requested' | 'payment_pending';
  paymentMethod: 'izipay' | 'culqi';
  currency: 'PEN' | 'USD';
  amountCents: number | null;
  date: string;
  people: number;
  preview: boolean;
};

// Only used while Supabase is not configured, so the public preview can exercise the form.
const previewReservations: Array<Record<string, unknown>> = [];

export async function createTourReservation(input: TourReservationInput): Promise<TourReservationResult> {
  const tour = getTour(input.tourSlug);
  if (!tour) throw new Error('Paseo no encontrado.');
  const variant = tour.variants.find((item) => item.slug === input.variantSlug);
  if (tour.variants.length > 0 && !variant) throw new Error('Elige una modalidad.');
  if (input.people > tour.maxPeople) throw new Error(`Este paseo admite hasta ${tour.maxPeople} personas por reserva.`);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(new Date());
  if (input.date < today) throw new Error('Elige una fecha a partir de hoy.');

  const unitPrice = input.currency === 'PEN' ? tour.pricePenCents : tour.priceUsdCents;
  const amountCents = unitPrice === null ? null : unitPrice * input.people;
  const status: TourReservationResult['status'] = amountCents === null ? 'requested' : 'payment_pending';
  const code = `T-${crypto.randomUUID().replaceAll('-', '').slice(0, 8).toUpperCase()}`;
  const row = {
    code,
    tour_slug: tour.slug,
    tour_title_es: tour.titleEs,
    tour_title_en: tour.titleEn,
    variant_slug: variant?.slug ?? '',
    variant_title_es: variant?.titleEs ?? '',
    variant_title_en: variant?.titleEn ?? '',
    tour_date: input.date,
    people: input.people,
    currency: input.currency,
    amount_cents: amountCents,
    payment_method: input.paymentMethod,
    status,
    first_name: input.firstName,
    last_name: input.lastName,
    email: input.email,
    phone: input.phone,
  };
  const result: TourReservationResult = {
    code,
    status,
    paymentMethod: input.paymentMethod,
    currency: input.currency,
    amountCents,
    date: input.date,
    people: input.people,
    preview: true,
  };

  const hasSupabase = Boolean(process.env['SUPABASE_URL'] && process.env['SUPABASE_SERVICE_ROLE_KEY']);
  if (!hasSupabase) {
    previewReservations.push({ ...row, created_at: new Date().toISOString() });
    return result;
  }

  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { error } = await supabaseAdmin.from('tour_reservations').insert(row);
  if (error) {
    console.error('Tour reservation failed', error);
    throw new Error('No se pudo guardar la reserva.');
  }

  const { sendOwnerEmail } = await import('./email.server');
  await sendOwnerEmail({
    subject: `Chikan: nueva reserva de paseo (${tour.titleEs})`,
    text: [
      `Reserva: ${code}`,
      `Paseo: ${tour.titleEs}${variant ? ` · ${variant.titleEs}` : ''}`,
      `Fecha: ${input.date}`,
      `Personas: ${input.people}`,
      `Moneda: ${input.currency}`,
      `Monto: ${amountCents === null ? 'por confirmar' : (amountCents / 100).toFixed(2)}`,
      `Método de pago: ${input.paymentMethod}`,
      `Nombre: ${input.firstName} ${input.lastName}`,
      `Correo: ${input.email}`,
      `Teléfono: ${input.phone}`,
    ].join('\n'),
    replyTo: input.email,
    idempotencyKey: `tour-${code}`,
  });

  return { ...result, preview: false };
}
