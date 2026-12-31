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

  it('registers a rooftop reservation with its time slot and entry fee', async () => {
    const result = await createExperienceReservation({
      ...base,
      service: 'rooftop',
      people: 4,
      startTime: '18:00',
      hours: 4,
      drinkMode: 'own',
    });
    expect(result.service).toBe('rooftop');
    expect(result.people).toBe(4);
    expect(result.amountCents).toBe(8000);
  });

  it('applies the S/ 15 rate from 5 people and free entry for bar consumption', async () => {
    const own = await createExperienceReservation({
      ...base,
      service: 'rooftop',
      people: 5,
      startTime: '18:00',
      hours: 3,
      drinkMode: 'own',
    });
    expect(own.amountCents).toBe(7500);
    const bar = await createExperienceReservation({
      ...base,
      service: 'rooftop',
      people: 40,
      startTime: '18:00',
      hours: 4,
      drinkMode: 'bar',
    });
    expect(bar.amountCents).toBe(0);
  });

  it('rejects a rooftop booking outside 09:00–22:00 or longer than 5 hours', async () => {
    await expect(
      createExperienceReservation({ ...base, service: 'rooftop', startTime: '21:00', hours: 2, drinkMode: 'bar' }),
    ).rejects.toThrow('09:00');
    await expect(
      createExperienceReservation({ ...base, service: 'rooftop', startTime: '10:00', hours: 6, drinkMode: 'bar' }),
    ).rejects.toThrow('09:00');
  });

  it('rejects a date in the past', async () => {
    await expect(createExperienceReservation({ ...base, date: '2020-01-01' })).rejects.toThrow('Elige una fecha a partir de hoy.');
  });
});
