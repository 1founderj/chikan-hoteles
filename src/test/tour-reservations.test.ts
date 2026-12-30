import { describe, expect, it } from 'vitest';
import { createTourReservation } from '@/lib/tour.server';

const base = {
  tourSlug: 'ruta-del-sillar',
  variantSlug: '',
  date: '2099-01-10',
  people: 2,
  currency: 'PEN' as const,
  paymentMethod: 'izipay' as const,
  firstName: 'Ana',
  lastName: 'Pérez',
  email: 'ana@example.com',
  phone: '999999999',
};

describe('Tour reservations', () => {
  it('registers a preview reservation with the chosen payment method and pending payment', async () => {
    const result = await createTourReservation(base);
    expect(result.preview).toBe(true);
    expect(result.status).toBe('payment_pending');
    expect(result.amountCents).toBeNull();
    expect(result.paymentMethod).toBe('izipay');
    expect(result.currency).toBe('PEN');
    expect(result.people).toBe(2);
    expect(result.code).toMatch(/^T-[A-F0-9]{8}$/);
  });

  it('requires a Colca option when the tour has variants', async () => {
    await expect(createTourReservation({ ...base, tourSlug: 'colca', variantSlug: '' })).rejects.toThrow('Elige una modalidad.');
    const result = await createTourReservation({ ...base, tourSlug: 'colca', variantSlug: 'full-day' });
    expect(result.preview).toBe(true);
  });

  it('rejects a date in the past', async () => {
    await expect(createTourReservation({ ...base, date: '2020-01-01' })).rejects.toThrow('Elige una fecha a partir de hoy.');
  });
});
