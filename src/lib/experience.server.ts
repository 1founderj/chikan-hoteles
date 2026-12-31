import { terraceEntryRate, terraceEntryTotal, terraceHours } from './terrace';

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
  startTime?: string | undefined;
  hours?: number | undefined;
  drinkMode?: 'bar' | 'own' | undefined;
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
  const schedule = input.service === 'rooftop' && input.startTime
    ? terraceHours(input.startTime, input.hours ?? 0)
    : null;
  if (input.service === 'rooftop' && !schedule) {
    throw new Error('La terraza se reserva entre las 09:00 y las 22:00, con un máximo de 5 horas por reserva.');
  }
  if (input.service === 'rooftop' && !input.drinkMode) {
    throw new Error('Elige si consumirás del bar o si traes tu propia bebida.');
  }
  const amountCents = input.service === 'rooftop'
    ? input.drinkMode === 'own'
      ? terraceEntryTotal(input.people)
      : 0
    : null;
  const drinkNote = input.service === 'rooftop' && input.drinkMode
    ? input.drinkMode === 'own'
      ? `Entrada con bebida propia: ${input.people} × S/ ${(terraceEntryRate(input.people) / 100).toFixed(2)} = S/ ${((amountCents ?? 0) / 100).toFixed(2)}. Incluye 1 drink de cortesía por persona.`
      : 'Consumo del bar: entrada gratuita. Incluye 1 drink de cortesía por persona; el consumo del bar se paga en el lugar.'
    : '';
  const scheduleNote = schedule && input.startTime && input.hours
    ? `Horario terraza: ${input.startTime}–${schedule.endLabel} (${input.hours} h).`
    : '';
  const notes = [scheduleNote, drinkNote, input.notes.trim()].filter(Boolean).join('\n').slice(0, 4000);

  const code = `E-${crypto.randomUUID().replaceAll('-', '').slice(0, 8).toUpperCase()}`;
  const row = {
    code,
    service: input.service,
    reservation_date: input.date,
    people: input.people,
    currency: input.currency,
    amount_cents: amountCents,
    payment_method: input.paymentMethod,
    status: 'payment_pending' as const,
    first_name: input.firstName,
    last_name: input.lastName,
    email: input.email,
    phone: input.phone,
    company: input.company,
    notes,
  };
  const result: ExperienceReservationResult = {
    code,
    status: 'payment_pending',
    service: input.service,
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
  const { error } = await supabaseAdmin.from('experience_reservations').insert(row);
  if (error) {
    console.error('Experience reservation failed', error);
    throw new Error('No se pudo guardar la reserva.');
  }

  return { ...result, preview: false };
}
