import { describe, expect, it } from 'vitest';
import { createExperienceReservation } from '@/lib/experience.server';

const base = {
  service: 'event' as const,
  date: '2099-01-10',
  people: 10,
  currency: 'PEN' as const,
  paymentMethod: 'izipay' as const,
  firstName: 'Ana',
  lastName: 'Pérez',
  email: 'ana@example.com',
  phone: '999999999',
  company: 'Empresa',
  notes: 'Reunión de trabajo',
};

describe('Experience reservations', () => {
  it('registers an event reservation pending online payment', async () => {
    const result = await createExperienceReservation(base);
    expect(result.preview).toBe(true);
    expect(result.status).toBe('payment_pending');
    expect(result.service).toBe('event');
    expect(result.amountCents).toBeNull();
    expect(result.code).toMatch(/^E-[A-F0-9]{8}$/);
  });

  it('registers a rooftop reservation', async () => {
    const result = await createExperienceReservation({ ...base, service: 'rooftop', people: 4 });
    expect(result.service).toBe('rooftop');
    expect(result.people).toBe(4);
  });

  it('rejects a date in the past', async () => {
    await expect(createExperienceReservation({ ...base, date: '2020-01-01' })).rejects.toThrow('Elige una fecha a partir de hoy.');
  });
});
