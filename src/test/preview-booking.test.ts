import { beforeEach, describe, expect, it } from 'vitest';
import {
  previewFindRooms,
  previewHold,
  previewMode,
  previewPay,
  previewRead,
  previewRelease,
} from '@/lib/preview-booking.server';

const arrival = '2027-01-10';
const departure = '2027-01-12';

const guest = {
  first_name: 'Ana',
  last_name: 'Prueba',
  email: 'ana@example.com',
  phone: '+51 999 999 999',
  country: 'PE',
  locale: 'es' as const,
  terms: true as const,
  tax_notice: false,
};

beforeEach(() => {
  delete process.env['SUPABASE_URL'];
  delete process.env['SUPABASE_PUBLISHABLE_KEY'];
  delete process.env['SUPABASE_ANON_KEY'];
  // Limpia reservas previas de la vista previa.
  const holder = globalThis as typeof globalThis & { __chikanPreviewBookings?: Map<string, unknown> };
  holder.__chikanPreviewBookings?.clear();
});

describe('Preview booking flow', () => {
  it('quotes available rooms for the requested stay', () => {
    expect(previewMode()).toBe(true);
    const result = previewFindRooms({ arrival, departure, guests: 2, country: 'PE' });
    const doble = result.rooms.find((room) => room.id === 'doble');
    expect(doble).toBeTruthy();
    expect(doble?.nights).toBe(2);
    expect(doble?.pen.total).toBe(28000);
    expect(result.rooms.some((room) => room.id === 'individual')).toBe(false);
  });

  it('holds a room, confirms it with a demo payment and frees it only when released', async () => {
    const quote = previewFindRooms({ arrival, departure, guests: 2, country: 'PE' });
    const total = quote.rooms.find((room) => room.id === 'doble')?.pen.total ?? 0;

    const hold = await previewHold({ ...guest, room_type_id: 'doble', arrival, departure, guests: 2, expected_pen: total });
    expect(hold.code).toMatch(/^CHK-/);
    expect(hold.token).toHaveLength(64);

    const afterHold = previewFindRooms({ arrival, departure, guests: 2, country: 'PE' });
    expect(afterHold.rooms.some((room) => room.id === 'doble')).toBe(false);

    const held = await previewRead(hold.id, hold.token);
    expect(held?.status).toBe('held');

    const paid = await previewPay(hold.id, hold.token, 'izipay');
    expect(paid.booking.status).toBe('confirmed');
    expect(paid.booking.paid_cents).toBe(total);
    expect(paid.booking.payment_method).toBe('izipay');
    expect(paid.demo).toBe(true);

    const confirmed = await previewRead(hold.id, hold.token);
    expect(confirmed?.status).toBe('confirmed');

    const released = await previewRelease(hold.id, hold.token);
    expect(released.status).toBe('confirmed');
  });

  it('keeps the family room out of online booking and points it to WhatsApp', async () => {
    const rooms = previewFindRooms({ arrival, departure, guests: 4, country: 'PE' });
    expect(rooms.rooms.some((room) => room.id === 'familiar')).toBe(false);
    await expect(
      previewHold({
        ...guest,
        room_type_id: 'familiar',
        arrival,
        departure,
        guests: 4,
        expected_pen: 40000,
      }),
    ).rejects.toThrow(/WhatsApp/);
  });

  it('rejects an invalid token and lets a user release a pending hold', async () => {
    const hold = await previewHold({ ...guest, room_type_id: 'superior', arrival, departure, guests: 2, expected_pen: 39400 });
    const invalid = await previewRead(hold.id, 'f'.repeat(64));
    expect(invalid).toBeNull();

    const released = await previewRelease(hold.id, hold.token);
    expect(released.status).toBe('cancelled');
    const rooms = previewFindRooms({ arrival, departure, guests: 2, country: 'PE' });
    expect(rooms.rooms.some((room) => room.id === 'superior')).toBe(true);
  });
});
