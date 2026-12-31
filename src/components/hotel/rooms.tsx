import { useState } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Users, BedDouble, MoveUpRight, Images } from 'lucide-react';
import { hotelQuery } from '@/lib/hotel.query';
import { tr, money, type Locale, whatsapp, isWhatsAppOnlyRoom } from '@/lib/hotel';
import { SectionTitle, CoverPhoto, Eyebrow } from './ui';
import { PhotoLightbox } from './photo-lightbox';
import { FamiliarWhatsApp } from './familiar-whatsapp';

export function Rooms({ locale }: { locale: Locale }) {
  const { data: hotel } = useSuspenseQuery(hotelQuery());
  return (
    <div className="page-container">
      <SectionTitle
        locale={locale}
        eyebrow={tr(locale, 'DESCANSA A TU RITMO', 'REST AT YOUR PACE')}
        title={tr(locale, 'Tu lugar en Arequipa.', 'Your place in Arequipa.')}
        text={tr(
          locale,
          'Cada viaje empieza con un espacio para descansar. Descubre nuestras habitaciones y reserva directamente en línea.',
          'Every journey begins with a space to rest. Discover our rooms and book directly online.',
        )}
      />
      <div className="room-grid">
        {hotel.rooms.map((room, i) => (
          <article className="room-card" key={room.id}>
            <Link
              to="/$lang/habitaciones/$slug"
              params={{ lang: locale, slug: room.slug }}
              aria-label={tr(locale, `Ver habitación ${i + 1}`, `View room ${i + 1}`)}
            >
              <CoverPhoto
                locale={locale}
                area={tr(locale, 'la habitación', 'the room')}
                photo={hotel.photos.find((p) => p.room_type_id === room.id)}
                className="room-card-photo"
              />
            </Link>
            <div className="room-card-content">
              <span className="room-index">CHIKAN / {String(i + 1).padStart(2, '0')}</span>
              <h2>{tr(locale, room.name_es, room.name_en)}</h2>
              {isWhatsAppOnlyRoom(room.slug) && (
                <span className="room-whatsapp-badge">{tr(locale, 'Solo por WhatsApp', 'WhatsApp only')}</span>
              )}
              <p>{tr(locale, room.description_es, room.description_en)}</p>
              <div className="room-facts">
                <span>
                  <BedDouble size={16} />
                  {tr(locale, room.beds_es || 'Camas por confirmar', room.beds_en || 'Beds to be confirmed')}
                </span>
                <span>
                  <Users size={16} />
                  {room.total_units === 0
                    ? tr(locale, 'Capacidad por confirmar', 'Capacity to be confirmed')
                    : tr(locale, `Hasta ${room.max_guests} personas`, `Up to ${room.max_guests} guests`)}
                </span>
              </div>
              <div className="room-price">
                <span>
                  {room.base_price_pen_cents
                    ? money(room.base_price_pen_cents, 'PEN', locale)
                    : tr(locale, 'Tarifa por confirmar', 'Rate to be confirmed')}
                  <small>{tr(locale, 'por noche', 'per night')}</small>
                </span>
                <Link
                  to="/$lang/habitaciones/$slug"
                  params={{ lang: locale, slug: room.slug }}
                  className="round-arrow"
                  aria-label={tr(locale, 'Ver detalles', 'View details')}
                >
                  <ArrowUpRight size={22} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="fine-print">{tr(locale, 'Todas las tarifas incluyen IGV + impuestos.', 'All rates include VAT + taxes.')}</p>
    </div>
  );
}

export function RoomDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const { data: hotel } = useSuspenseQuery(hotelQuery());
  const [active, setActive] = useState<number | null>(null);
  const room = hotel.rooms.find((r) => r.slug === slug);
  if (!room)
    return (
      <div className="page-container empty-state">
        <h1>{tr(locale, 'Habitación no encontrada', 'Room not found')}</h1>
        <Link to="/$lang/habitaciones" params={{ lang: locale }} className="button-primary">
          {tr(locale, 'Ver habitaciones', 'View rooms')}
        </Link>
      </div>
    );
  const roomPhotos = hotel.photos.filter((p) => p.room_type_id === room.id);
  const mainPhoto = roomPhotos[0];
  const caption = (photo: { alt_es: string; alt_en: string }) => tr(locale, photo.alt_es, photo.alt_en);

  return (
    <div className="page-container">
      <div className="breadcrumb">
        <Link to="/$lang/habitaciones" params={{ lang: locale }}>
          {tr(locale, 'Habitaciones', 'Rooms')}
        </Link>
        <span>/</span>
        <span>{tr(locale, room.name_es, room.name_en)}</span>
      </div>
      <div className="detail-grid">
        <div className="room-gallery">
          {mainPhoto ? (
            <>
              <button
                type="button"
                className="room-gallery-main-button"
                onClick={() => setActive(0)}
                aria-label={tr(locale, 'Ampliar galería de la habitación', 'Enlarge room gallery')}
              >
                <img src={mainPhoto.url} alt={caption(mainPhoto)} className="room-gallery-main" />
                <span className="room-gallery-zoom">
                  <Images size={16} aria-hidden="true" />
                  {tr(
                    locale,
                    `${roomPhotos.length} fotos · ver galería`,
                    `${roomPhotos.length} photos · view gallery`,
                  )}
                </span>
              </button>
              {roomPhotos.length > 1 && (
                <div className="room-gallery-thumbs">
                  {roomPhotos.map((photo, index) => (
                    <button
                      type="button"
                      key={photo.id}
                      className={index === active ? 'selected' : ''}
                      onClick={() => setActive(index)}
                      aria-label={tr(
                        locale,
                        `Abrir foto ${index + 1} de ${roomPhotos.length}`,
                        `Open photo ${index + 1} of ${roomPhotos.length}`,
                      )}
                    >
                      <img src={photo.url} alt={caption(photo)} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
              <PhotoLightbox
                photos={roomPhotos}
                index={active}
                onIndexChange={setActive}
                onClose={() => setActive(null)}
                locale={locale}
              />
            </>
          ) : (
            <CoverPhoto
              locale={locale}
              area={tr(locale, 'la habitación', 'the room')}
              photo={undefined}
              className="room-gallery-main"
            />
          )}
        </div>
        <div>
          <Eyebrow>CHIKAN / {tr(locale, 'HABITACIONES', 'ROOMS')}</Eyebrow>
          <h1>{tr(locale, room.name_es, room.name_en)}</h1>
          <p>{tr(locale, room.description_es, room.description_en)}</p>
          <div className="detail-facts">
            <p>
              <BedDouble size={19} />
              {tr(locale, room.beds_es || 'Camas por confirmar', room.beds_en || 'Beds to be confirmed')}
            </p>
            <p>
              <Users size={19} />
              {room.total_units === 0
                ? tr(locale, 'Capacidad por confirmar', 'Capacity to be confirmed')
                : tr(locale, `Hasta ${room.max_guests} personas`, `Up to ${room.max_guests} guests`)}
            </p>
            {room.size_m2 && (
              <p>
                <MoveUpRight size={19} />
                {`${room.size_m2} m²`}
              </p>
            )}
          </div>
          <h3>{tr(locale, 'Servicios', 'Amenities')}</h3>
          <p>
            {(locale === 'es' ? room.amenities_es : room.amenities_en).join(' · ') ||
              tr(locale, 'Servicios por confirmar.', 'Amenities to be confirmed.')}
          </p>
          <h3>{tr(locale, 'Tarifa y políticas', 'Rate and policies')}</h3>
          <p>
            {room.base_price_pen_cents
              ? money(room.base_price_pen_cents, 'PEN', locale)
              : tr(locale, 'Tarifa por confirmar.', 'Rate to be confirmed.')}
          </p>
          <p>{tr(locale, 'Incluye IGV + impuestos.', 'Includes VAT + taxes.')}</p>
          <p>
            {tr(
              locale,
              hotel.settings.cancellation_es || 'Política de cancelación por confirmar.',
              hotel.settings.cancellation_en || 'Cancellation policy to be confirmed.',
            )}
          </p>
          {isWhatsAppOnlyRoom(room.slug) ? (
            <FamiliarWhatsApp locale={locale} />
          ) : (
            <>
              <Link
                to="/$lang/reserva"
                params={{ lang: locale }}
                search={{ room: room.id }}
                className="button-primary"
              >
                {tr(locale, 'Reservar esta habitación', 'Book this room')}
                <ArrowUpRight size={18} />
              </Link>
              <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">
                {tr(locale, 'Tengo una consulta', 'I have a question')}
                <ArrowUpRight size={18} />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
