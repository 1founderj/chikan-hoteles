export type ExperienceReservationInput = {
  service: 'event' | 'rooftop';
  date: string;
  people: number;
  currency: 'PEN' | 'USD';
  paymentMethod: 'izipay' | 'culqi';
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
};

export type ExperienceReservationResult = {
  code: string;
  status: 'payment_pending';
  service: 'event' | 'rooftop';
  paymentMethod: 'izipay' | 'culqi';
  currency: 'PEN' | 'USD';
  amountCents: number | null;
  date: string;
  people: number;
  preview: boolean;
};

const previewReservations: Array<Record<string, unknown>> = [];

export async function createExperienceReservation(input: ExperienceReservationInput): Promise<ExperienceReservationResult> {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(new Date());
  if (input.date < today) throw new Error('Elige una fecha a partir de hoy.');
  if (input.people > 40) throw new Error('El espacio admite hasta 40 personas por reserva.');

  const code = `E-${crypto.randomUUID().replaceAll('-', '').slice(0, 8).toUpperCase()}`;
  const row = {
    code,
    service: input.service,
    reservation_date: input.date,
    people: input.people,
    currency: input.currency,
    amount_cents: null,
    payment_method: input.paymentMethod,
    status: 'payment_pending' as const,
    first_name: input.firstName,
    last_name: input.lastName,
    email: input.email,
    phone: input.phone,
    company: input.company,
    notes: input.notes,
  };
  const result: ExperienceReservationResult = {
    code,
    status: 'payment_pending',
    service: input.service,
    paymentMethod: input.paymentMethod,
    currency: input.currency,
    amountCents: null,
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
  const { error } = await supabaseAdmin.from('experience_reservations').insert(row);
  if (error) {
    console.error('Experience reservation failed', error);
    throw new Error('No se pudo guardar la reserva.');
  }

  return { ...result, preview: false };
}
