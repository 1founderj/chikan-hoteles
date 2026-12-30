import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { HOTEL_SEED_ROOMS, HOTEL_SEED_PHOTOS } from '@/lib/hotel-photo-seed';

describe('Hotel photo seed', () => {
  it('defines 21 provisional rooms with unique slugs', () => {
    expect(HOTEL_SEED_ROOMS).toHaveLength(21);
    expect(new Set(HOTEL_SEED_ROOMS.map(room => room.slug)).size).toBe(21);
    expect(HOTEL_SEED_ROOMS[0]?.nameEs).toBe('Habitación 1 (Nombre provisional)');
    expect(HOTEL_SEED_ROOMS[20]?.slug).toBe('habitacion-21');
  });

  it('covers every room and the common areas with photos', () => {
    for (let room = 1; room <= 21; room += 1) {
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
