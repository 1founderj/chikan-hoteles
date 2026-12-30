import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { HOTEL_SEED_ROOMS, HOTEL_SEED_PHOTOS } from '@/lib/hotel-photo-seed';

describe('Hotel photo seed', () => {
  it('defines the five confirmed room categories with unique slugs and rates', () => {
    expect(HOTEL_SEED_ROOMS).toHaveLength(5);
    expect(new Set(HOTEL_SEED_ROOMS.map(room => room.slug)).size).toBe(5);
    expect(HOTEL_SEED_ROOMS.map(room => room.slug)).toEqual(['superior', 'doble', 'estandar', 'individual', 'familiar']);
    expect(HOTEL_SEED_ROOMS.map(room => room.basePricePenCents)).toEqual([19700, 14000, 13700, 11700, 20000]);
    expect(HOTEL_SEED_ROOMS[0]?.nameEs).toBe('Habitación Superior');
    expect(HOTEL_SEED_ROOMS[4]?.nameEs).toBe('Habitación Familiar');
    for (const room of HOTEL_SEED_ROOMS) {
      expect(room.amenitiesEs).toEqual(expect.arrayContaining(['WiFi', 'Desayuno', 'Servicios generales', 'Blancos', 'Baño privado']));
    }
  });

  it('covers every room and the common areas with photos', () => {
    for (let room = 1; room <= 5; room += 1) {
      const count = HOTEL_SEED_PHOTOS.filter(photo => photo.room === room).length;
      expect(count, `room ${room}`).toBeGreaterThanOrEqual(3);
    }
    for (const area of ['casona', 'eventos', 'terraza'] as const) {
      expect(HOTEL_SEED_PHOTOS.filter(photo => photo.area === area).length, area).toBeGreaterThan(0);
    }
  });

  it('points to files that exist in public/', () => {
    const missing = HOTEL_SEED_PHOTOS.filter(photo => !existsSync(resolve(process.cwd(), 'public', photo.src.replace(/^\//, ''))));
    expect(missing).toEqual([]);
  });
});
