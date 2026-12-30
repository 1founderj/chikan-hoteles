import { describe, expect, it } from 'vitest';
import { GALLERY_HIDDEN_PATHS } from '@/lib/gallery-curation';
import { HOTEL_SEED_PHOTOS } from '@/lib/hotel-photo-seed';

describe('Gallery curation', () => {
  it('hides only existing seed photos and keeps 74 in the gallery', () => {
    const seedPaths = new Set(HOTEL_SEED_PHOTOS.map((photo) => photo.storagePath));
    expect(GALLERY_HIDDEN_PATHS.size).toBe(49);
    for (const path of GALLERY_HIDDEN_PATHS) {
      expect(seedPaths.has(path)).toBe(true);
    }
    expect(HOTEL_SEED_PHOTOS.length - GALLERY_HIDDEN_PATHS.size).toBe(74);
  });
});
