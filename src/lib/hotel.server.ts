import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { HOTEL_SEED_PHOTOS, HOTEL_SEED_ROOMS } from './hotel-photo-seed';
import { hotelAddress } from './hotel';

type PublicRoom = Database['public']['Tables']['room_types']['Row'];
type PublicPhoto = Pick<Database['public']['Tables']['photos']['Row'], 'id' | 'room_type_id' | 'area' | 'storage_path' | 'alt_es' | 'alt_en' | 'sort_order'> & { url: string };
type PublicSettings = Pick<Database['public']['Tables']['hotel_settings']['Row'], 'id' | 'bookings_enabled' | 'tax_exemption_enabled' | 'tax_rate' | 'cancellation_es' | 'cancellation_en' | 'terms_es' | 'terms_en' | 'privacy_es' | 'privacy_en' | 'address' | 'legal_name' | 'ruc' | 'reception_email' | 'terrace_es' | 'terrace_en' | 'events_es' | 'events_en' | 'updated_at'>;
type PublicHotel = { rooms: PublicRoom[]; photos: PublicPhoto[]; settings: PublicSettings };

function supabaseConfigured() {
  return Boolean(process.env['SUPABASE_URL'] && (process.env['SUPABASE_PUBLISHABLE_KEY'] ?? process.env['SUPABASE_ANON_KEY']));
}

// Local preview used only while the Supabase environment variables are not configured.
// It serves the prepared photo catalog so the public website can be reviewed on localhost.
function previewHotel(): PublicHotel {
  const now = new Date().toISOString();
  const roomByNumber = new Map(HOTEL_SEED_ROOMS.map((room) => [room.number, room.slug] as const));
  const rooms: PublicRoom[] = HOTEL_SEED_ROOMS.map((room) => ({
    id: room.slug,
    slug: room.slug,
    name_es: room.nameEs,
    name_en: room.nameEn,
    description_es: room.descriptionEs,
    description_en: room.descriptionEn,
    beds_es: room.bedsEs,
    beds_en: room.bedsEn,
    size_m2: room.sizeM2,
    max_guests: room.maxGuests,
    amenities_es: room.amenitiesEs,
    amenities_en: room.amenitiesEn,
    total_units: room.totalUnits,
    web_units: room.webUnits,
    base_price_pen_cents: room.basePricePenCents,
    base_price_usd_cents: room.basePriceUsdCents,
    min_nights: room.minNights,
    is_published: room.isPublished,
    sort_order: room.sortOrder,
    created_at: now,
    updated_at: now,
  }));
  const photos: PublicPhoto[] = HOTEL_SEED_PHOTOS.map((photo, index) => ({
    id: `preview-${index + 1}`,
    room_type_id: photo.room === null ? null : (roomByNumber.get(photo.room) ?? null),
    area: photo.area,
    storage_path: photo.storagePath,
    alt_es: photo.altEs,
    alt_en: photo.altEn,
    sort_order: photo.sortOrder,
    url: photo.src,
  }));
  const settings: PublicSettings = {
    id: 'hotel',
    bookings_enabled: false,
    tax_exemption_enabled: false,
    tax_rate: 0.18,
    cancellation_es: '',
    cancellation_en: '',
    terms_es: '',
    terms_en: '',
    privacy_es: '',
    privacy_en: '',
    address: hotelAddress,
    legal_name: '',
    ruc: '20455979545',
    reception_email: 'chikanhoteles@gmail.com',
    terrace_es: '',
    terrace_en: '',
    events_es: '',
    events_en: '',
    updated_at: now,
  };
  return { rooms, photos, settings };
}

export function publicClient() {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'] ?? process.env['SUPABASE_ANON_KEY'];
  const url = process.env['SUPABASE_URL'];
  if (!key || !url) throw new Error('Hotel configuration unavailable');
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function publicHotel(): Promise<PublicHotel> {
  if (!supabaseConfigured()) return previewHotel();
  const db = publicClient();
  const [rooms, photos, settings] = await Promise.all([
    db.from('room_types').select('*').eq('is_published', true).order('sort_order').order('id'),
    db.from('photos').select('id,room_type_id,area,storage_path,alt_es,alt_en,sort_order').order('sort_order').order('id'),
    db.from('hotel_settings').select('id,bookings_enabled,tax_exemption_enabled,tax_rate,cancellation_es,cancellation_en,terms_es,terms_en,privacy_es,privacy_en,address,legal_name,ruc,reception_email,terrace_es,terrace_en,events_es,events_en,updated_at').eq('id', 'hotel').single(),
  ]);
  if (rooms.error || photos.error || settings.error) {
    console.error('Hotel read error', rooms.error, photos.error, settings.error);
    throw new Error('No se pudo cargar la información del hotel.');
  }
  // Files are private: only the server signs links, and only for photos listed in the public gallery table.
  const paths = photos.data.map((p) => p.storage_path);
  let signedData: { path: string | null; signedUrl: string | null }[] = [];
  for (let start = 0; start < paths.length; start += 100) {
    const batch = paths.slice(start, start + 100);
    let signed = await db.storage.from('photos').createSignedUrls(batch, 3600);
    if (signed.error) {
      console.error('Photo links unavailable', signed.error);
      try {
        const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
        const adminSigned = await supabaseAdmin.storage.from('photos').createSignedUrls(batch, 3600);
        if (!adminSigned.error) signed = adminSigned;
        else console.error('Photo links unavailable', adminSigned.error);
      } catch (error) {
        console.error('Photo links unavailable', error);
      }
    }
    signedData.push(...(signed.data ?? []));
  }
  return {
    rooms: rooms.data ?? [],
    photos: photos.data.map((p) => ({
      id: p.id,
      room_type_id: p.room_type_id,
      area: p.area,
      storage_path: p.storage_path,
      alt_es: p.alt_es,
      alt_en: p.alt_en,
      sort_order: p.sort_order,
      url: signedData.find((u) => u.path === p.storage_path)?.signedUrl ?? '',
    })),
    settings: settings.data,
  };
}
