import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { HOTEL_SEED_ROOMS, HOTEL_SEED_PHOTOS, type HotelSeedRoom } from '@/lib/hotel-photo-seed';

type ImportProgress = {
  phase: 'rooms' | 'photos' | 'done';
  done: number;
  total: number;
  message: string;
};

function isPlaceholder(name: string) {
  const value = name.toLowerCase();
  return value.includes('por confirmar') || value.includes('nombre provisional') || value.includes('provisional name') || value.includes('to be confirmed');
}

function roomSeedValues(room: HotelSeedRoom) {
  return {
    name_es: room.nameEs,
    name_en: room.nameEn,
    description_es: room.descriptionEs,
    description_en: room.descriptionEn,
    beds_es: room.bedsEs,
    beds_en: room.bedsEn,
    max_guests: room.maxGuests,
    size_m2: room.sizeM2,
    amenities_es: room.amenitiesEs,
    amenities_en: room.amenitiesEn,
    base_price_pen_cents: room.basePricePenCents,
    base_price_usd_cents: room.basePriceUsdCents,
    total_units: room.totalUnits,
    web_units: room.webUnits,
    min_nights: room.minNights,
    sort_order: room.sortOrder,
    is_published: room.isPublished,
  };
}

export function PhotoImporter() {
  const client = useQueryClient();
  const [progress, setProgress] = useState<ImportProgress | null>(null);
  const [error, setError] = useState('');
  const running = progress !== null && progress.phase !== 'done';

  async function run() {
    if (running) return;
    setError('');
    setProgress({ phase: 'rooms', done: 0, total: HOTEL_SEED_ROOMS.length, message: 'Revisando las habitaciones…' });
    try {
      const { data: existingRooms, error: roomsError } = await supabase
        .from('room_types')
        .select('id,slug,name_es,name_en')
        .order('sort_order');
      if (roomsError) throw roomsError;
      const knownRooms = new Map((existingRooms ?? []).map(room => [room.slug, room] as const));

      let roomsDone = 0;
      for (const room of HOTEL_SEED_ROOMS) {
        const existing = knownRooms.get(room.slug);
        if (!existing) {
          const { error: insertError } = await supabase.from('room_types').insert({
            slug: room.slug,
            ...roomSeedValues(room),
          });
          if (insertError) throw new Error(`No se pudo crear la habitación ${room.number}: ${insertError.message}`);
        } else if (isPlaceholder(existing.name_es) || isPlaceholder(existing.name_en)) {
          const { error: updateError } = await supabase
            .from('room_types')
            .update(roomSeedValues(room))
            .eq('id', existing.id);
          if (updateError) throw new Error(`No se pudo actualizar la habitación ${room.number}: ${updateError.message}`);
        }
        roomsDone += 1;
        setProgress({ phase: 'rooms', done: roomsDone, total: HOTEL_SEED_ROOMS.length, message: 'Preparando las habitaciones…' });
      }

      const { data: refreshedRooms, error: refreshError } = await supabase.from('room_types').select('id,slug');
      if (refreshError) throw refreshError;
      const roomIds = new Map((refreshedRooms ?? []).map(room => [room.slug, room.id] as const));
      const roomSlugByNumber = new Map(HOTEL_SEED_ROOMS.map(room => [room.number, room.slug] as const));

      const { data: existingPhotos, error: photosError } = await supabase.from('photos').select('storage_path');
      if (photosError) throw photosError;
      const already = new Set((existingPhotos ?? []).map(photo => photo.storage_path));

      let photosDone = 0;
      let uploaded = 0;
      let skipped = 0;
      for (const photo of HOTEL_SEED_PHOTOS) {
        if (already.has(photo.storagePath)) {
          skipped += 1;
        } else {
          const response = await fetch(photo.src);
          if (!response.ok) throw new Error(`No se encontró la imagen ${photo.src}.`);
          const blob = await response.blob();

          let upload = await supabase.storage.from('photos').upload(photo.storagePath, blob, { contentType: 'image/webp' });
          if (upload.error && /exists|already/i.test(upload.error.message)) {
            await supabase.storage.from('photos').remove([photo.storagePath]);
            upload = await supabase.storage.from('photos').upload(photo.storagePath, blob, { contentType: 'image/webp' });
          }
          if (upload.error) throw new Error(`No se pudo subir ${photo.src}: ${upload.error.message}`);

          let roomId: string | null = null;
          if (photo.room !== null) {
            const slug = roomSlugByNumber.get(photo.room);
            if (!slug) throw new Error(`No se encontró la habitación ${photo.room}.`);
            const id = roomIds.get(slug);
            if (!id) throw new Error(`No se encontró la habitación ${photo.room}.`);
            roomId = id;
          }

          const { error: insertError } = await supabase.from('photos').insert({
            room_type_id: roomId,
            area: photo.area,
            storage_path: photo.storagePath,
            alt_es: photo.altEs,
            alt_en: photo.altEn,
            sort_order: photo.sortOrder,
          });
          if (insertError) throw new Error(`No se pudo registrar ${photo.src}: ${insertError.message}`);

          already.add(photo.storagePath);
          uploaded += 1;
        }
        photosDone += 1;
        setProgress({
          phase: 'photos',
          done: photosDone,
          total: HOTEL_SEED_PHOTOS.length,
          message: `Subiendo fotografías… ${photosDone} de ${HOTEL_SEED_PHOTOS.length}`,
        });
      }

      setProgress({
        phase: 'done',
        done: photosDone,
        total: HOTEL_SEED_PHOTOS.length,
        message: `Listo: ${HOTEL_SEED_ROOMS.length} habitaciones y ${uploaded} fotos nuevas (${skipped} ya estaban en la galería).`,
      });
      void client.invalidateQueries();
    } catch (cause) {
      setProgress(null);
      setError(cause instanceof Error ? cause.message : 'No se pudo completar la importación.');
    }
  }

  return (
    <div className="admin-form">
      <h2>Importar habitaciones y fotografías</h2>
      <p>
        Crea o actualiza las {HOTEL_SEED_ROOMS.length} habitaciones con sus tarifas y servicios, y sube {HOTEL_SEED_PHOTOS.length} fotografías
        optimizadas de las habitaciones, la casona, la terraza y la sala de convenciones. Se puede ejecutar de nuevo sin duplicar.
      </p>
      <p>Se usa tu sesión de administrador. Mantén esta pestaña abierta hasta que termine.</p>
      {progress && (
        <div className="notice" role="status" aria-live="polite">
          <p>{progress.message}</p>
          {progress.total > 0 && <progress value={progress.done} max={progress.total} style={{ width: '100%' }} />}
        </div>
      )}
      {error && <p className="notice" role="alert">{error}</p>}
      <button type="button" className="button-primary" onClick={() => void run()} disabled={running}>
        {running ? 'Importando…' : 'Importar habitaciones y fotos'}
      </button>
    </div>
  );
}
