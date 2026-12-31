import { useState } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Sunrise, Coffee, Users, CalendarDays, ArrowUpRight, MapPin, Wine, Beer } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { hotelQuery } from '@/lib/hotel.query';
import { tr, type Locale, whatsapp, hotelAddress } from '@/lib/hotel';
import { SectionTitle, CoverPhoto, Eyebrow } from './ui';
import { PhotoLightbox } from './photo-lightbox';
import { ExperienceBookingForm } from './experience-booking';
import eventosPhoto from '@/assets/eventos.webp';
import rooftopDiaPhoto from '@/assets/rooftop-especial-dia.webp';
import { HotelMap } from './hotel-map';
export function Experience({ locale, kind }: { locale: Locale; kind: 'terrace' | 'event' }) {
  const { data: hotel } = useSuspenseQuery(hotelQuery());
  const event = kind === 'event';
  const areaPhotos = hotel.photos.filter((p) => p.area === (event ? 'eventos' : 'terraza') && p.url);
  const [active, setActive] = useState<number | null>(null);
  const eventCover = {
    url: eventosPhoto,
    alt_es: 'Sala de eventos con mesas y sillas',
    alt_en: 'Event room with tables and chairs',
  };
  const terraceCover = areaPhotos[0]
    ? { url: areaPhotos[0].url, alt_es: areaPhotos[0].alt_es, alt_en: areaPhotos[0].alt_en }
    : {
        url: rooftopDiaPhoto,
        alt_es: 'Terraza de Chikan Hoteles con piscina y vista al Misti',
        alt_en: 'Chikan Hoteles rooftop with pool and Misti view',
      };
  const coverPhoto = event ? eventCover : terraceCover;
  const stripPhotos = event ? areaPhotos.slice(0, 5) : areaPhotos.slice(1);
  const stripOffset = event ? 0 : 1;

  return (
    <div className="page-container">
      <SectionTitle
        locale={locale}
        eyebrow={tr(locale, event ? 'ENCUENTROS CON PROPÓSITO' : 'TERRAZA / ROOFTOP', event ? 'MEANINGFUL GATHERINGS' : 'TERRACE / ROOFTOP')}
        title={tr(locale, event ? 'El espacio. Tu ocasión.' : 'Arequipa, desde otra mirada.', event ? 'Our space. Your occasion.' : 'Arequipa, from a fresh perspective.')}
        text={tr(
          locale,
          event
            ? 'Reúnete, celebra, comparte. Consulta las posibilidades de nuestro salón para tu próximo encuentro.'
            : 'Una pausa sobre la Ciudad Blanca. Descubre la terraza de Chikan y reserva por horas o solo el espacio.',
          event
            ? 'Meet, celebrate and share. Explore the possibilities of our venue for your next gathering.'
            : 'A pause above the White City. Discover Chikan’s rooftop and book by the hour or just the space.',
        )}
      />
      <button
        type="button"
        className="experience-cover-button"
        onClick={() => {
          if (areaPhotos.length) setActive(0);
        }}
        aria-label={tr(locale, 'Abrir galería de fotos', 'Open photo gallery')}
      >
        <CoverPhoto
          locale={locale}
          area={tr(locale, event ? 'el salón de eventos' : 'la terraza', event ? 'the event venue' : 'the rooftop')}
          photo={coverPhoto}
          className="experience-wide"
        />
      </button>
      {stripPhotos.length > 0 && (
        <div className={`experience-photo-strip ${stripPhotos.length > 5 ? 'many' : ''}`}>
          {stripPhotos.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              onClick={() => setActive(index + stripOffset)}
              aria-label={tr(
                locale,
                `Ampliar foto ${index + stripOffset + 1} de ${areaPhotos.length}`,
                `Enlarge photo ${index + stripOffset + 1} of ${areaPhotos.length}`,
              )}
            >
              <img src={photo.url} alt={tr(locale, photo.alt_es, photo.alt_en)} loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <PhotoLightbox
        photos={areaPhotos}
        index={active}
        onIndexChange={setActive}
        onClose={() => setActive(null)}
        locale={locale}
      />
      <div className="experience-detail">
        <div>
          <Eyebrow>
            {tr(
              locale,
              event ? 'UN ENCUENTRO A TU MEDIDA' : 'UNA PAUSA EN LAS ALTURAS',
              event ? 'A GATHERING YOUR WAY' : 'A PAUSE ABOVE THE CITY',
            )}
          </Eyebrow>
          <h2>
            {tr(
              locale,
              event ? 'Hagamos espacio\npara tu idea.' : 'El momento de\nbajar el ritmo.',
              event ? 'Make room\nfor your idea.' : 'A moment\nto slow down.',
            )}
          </h2>
          <p>
            {event
              ? tr(
                  locale,
                  hotel.settings.events_es ||
                    'Cuéntanos la fecha, el número de asistentes y lo que necesitas. Nuestro equipo te ayudará a conocer las opciones del salón.',
                  hotel.settings.events_en ||
                    'Tell us the date, number of attendees and what you need. Our team will help you explore the venue’s options.',
                )
              : tr(
                  locale,
                  hotel.settings.terrace_es ||
                    'Vive la terraza de Chikan: entrada gratis si consumes del bar (con 1 drink de cortesía por persona) o paga entrada con tu propia bebida (S/ 20 por persona de 1 a 4; S/ 15 de 5 a 40). Reserva por horas de 09:00 a 22:00 o reserva solo el espacio.',
                  hotel.settings.terrace_en ||
                    'Enjoy Chikan’s rooftop: free entry when you consume from the bar (with 1 complimentary drink per person) or pay an entry fee with your own drink (S/ 20 per person for 1 to 4; S/ 15 for 5 to 40). Book by the hour from 09:00 to 22:00 or book the space only.',
                )}
          </p>
          <div className="info-list">
            {event ? (
              <>
                <p>
                  <Users size={20} />
                  <span>
                    {tr(locale, 'Aforo', 'Capacity')}
                    <b>{tr(locale, 'Hasta 40 personas', 'Up to 40 people')}</b>
                  </span>
                </p>
                <p>
                  <CalendarDays size={20} />
                  <span>
                    {tr(locale, 'Disponibilidad y equipamiento', 'Availability & equipment')}
                    <b>{tr(locale, 'Consulta con nuestro equipo', 'Ask our team')}</b>
                  </span>
                </p>
              </>
            ) : (
              <>
                <p>
                  <CalendarDays size={20} />
                  <span>
                    {tr(locale, 'Horario de reserva', 'Booking hours')}
                    <b>{tr(locale, 'De 09:00 a 22:00 · máximo 5 horas por reserva', '09:00 to 22:00 · max. 5 hours per booking')}</b>
                  </span>
                </p>
                <p>
                  <Users size={20} />
                  <span>
                    {tr(locale, 'Aforo máximo', 'Maximum capacity')}
                    <b>{tr(locale, '40 personas', '40 people')}</b>
                  </span>
                </p>
                <p>
                  <Wine size={20} />
                  <span>
                    {tr(locale, 'Entrada con bebida propia', 'Entry with your own drink')}
                    <b>
                      {tr(
                        locale,
                        'S/ 20 por persona (1 a 4) · S/ 15 por persona (5 a 40)',
                        'S/ 20 per person (1 to 4) · S/ 15 per person (5 to 40)',
                      )}
                    </b>
                  </span>
                </p>
                <p>
                  <Beer size={20} />
                  <span>
                    {tr(locale, 'Consumo del bar · se paga aparte', 'Bar consumption · paid separately')}
                    <b>
                      {tr(
                        locale,
                        'Entrada gratis · 1 drink de cortesía por persona',
                        'Free entry · 1 complimentary drink per person',
                      )}
                    </b>
                  </span>
                </p>
                <p>
                  <Sunrise size={20} />
                  <span>
                    {tr(locale, 'Precio por hora', 'Hourly price')}
                    <b>{tr(locale, 'Sin costo', 'Free')}</b>
                  </span>
                </p>
                <p>
                  <Coffee size={20} />
                  <span>
                    {tr(locale, 'Servicios', 'Services')}
                    <b>{tr(locale, 'Café, tés y agua caliente', 'Coffee, teas and hot water')}</b>
                  </span>
                </p>
              </>
            )}
          </div>
          <p className="fine-print">
            {tr(
              locale,
              'La reserva queda registrada y sujeta a confirmación de disponibilidad. La entrada con bebida propia se paga en línea; la entrada por consumo del bar es gratuita.',
              'The reservation is registered and subject to availability confirmation. Entry with your own drink is paid online; entry when consuming from the bar is free.',
            )}
          </p>
        </div>
        <ExperienceBookingForm locale={locale} kind={kind} />
      </div>
    </div>
  );
}

export function Contact({locale}:{locale:Locale}) {
 const {data:hotel}=useSuspenseQuery(hotelQuery());
 const address=hotel.settings.address||hotelAddress;
 const mapQuery=encodeURIComponent(`Chikan Hoteles, ${address}, Perú`);
 const mapLink=`https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
 return <div className="page-container"><SectionTitle locale={locale} eyebrow={tr(locale,'NOS ENCONTRAMOS EN AREQUIPA','FIND US IN AREQUIPA')} title={tr(locale,'Estamos cerca.','We’re right here.')} text={tr(locale,'Vive la experiencia Chikan Hoteles. Te esperamos en el corazón de Arequipa; escríbenos y prepara tu llegada.','Live the Chikan Hoteles experience. We’ll be waiting for you in the heart of Arequipa; message us and plan your arrival.')}/><div className="contact-grid"><div className="contact-card"><MapPin size={30} strokeWidth={1}/><h2>Chikan Hoteles</h2><p>Arequipa, Perú</p><p>{address}</p><div className="contact-rule"/><span className="eyebrow">{tr(locale,'TELÉFONOS / WHATSAPP','PHONES / WHATSAPP')}</span><a className="contact-phone" href="tel:+515440540">(054) 40540</a><a className="contact-phone" href="tel:+51992486312">+51 992 486 312</a><a className="contact-phone" href="tel:+51958344910">+51 958 344 910</a>{hotel.settings.reception_email&&<a className="text-link" href={`mailto:${hotel.settings.reception_email}`}>{hotel.settings.reception_email}</a>}<a className="text-link" href="https://chikanhoteles.com" target="_blank" rel="noreferrer">chikanhoteles.com</a><a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">{tr(locale,'Escríbenos por WhatsApp','Message us on WhatsApp')}<ArrowUpRight size={18}/></a><h3>{tr(locale,'Cómo llegar','Getting here')}</h3><p>{tr(locale,'Escríbenos si necesitas indicaciones para llegar.','Message us if you need directions to get here.')}</p></div><div className="location-map">
 <HotelMap title={tr(locale, `Mapa de Chikan Hoteles, ${address}`, `Map of Chikan Hoteles, ${address}`)} />
 <div className="location-map-card">
  <span className="eyebrow">{tr(locale, 'CÓMO LLEGAR', 'FIND US')}</span>
  <strong>Chikan Hoteles</strong>
  <span>{address}</span>
  <a href={mapLink} target="_blank" rel="noreferrer" className="button-outline">
   {tr(locale, 'Abrir en Google Maps', 'Open in Google Maps')}<ArrowUpRight size={18} />
  </a>
 </div>
</div></div></div>;
}
