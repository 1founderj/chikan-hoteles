import { useSuspenseQuery } from '@tanstack/react-query';
import { Sunrise, Coffee, Users, CalendarDays, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { hotelQuery } from '@/lib/hotel.query';
import { tr, type Locale, whatsapp, hotelAddress } from '@/lib/hotel';
import { SectionTitle, CoverPhoto, Eyebrow } from './ui';
import { ExperienceBookingForm } from './experience-booking';
import eventosPhoto from '@/assets/eventos.webp';
import rooftopDiaPhoto from '@/assets/rooftop-especial-dia.webp';
import { HotelMap } from './hotel-map';
export function Experience({locale,kind}:{locale:Locale;kind:'terrace'|'event'}) {
 const {data:hotel}=useSuspenseQuery(hotelQuery()); const event=kind==='event'; const areaPhotos=hotel.photos.filter(p=>p.area===(event?'eventos':'terraza')&&p.url);
 return <div className="page-container"><SectionTitle locale={locale} eyebrow={tr(locale,event?'ENCUENTROS CON PROPÓSITO':'TERRAZA / ROOFTOP',event?'MEANINGFUL GATHERINGS':'TERRACE / ROOFTOP')} title={tr(locale,event?'El espacio. Tu ocasión.':'Arequipa, desde otra mirada.',event?'Our space. Your occasion.':'Arequipa, from a fresh perspective.')} text={tr(locale,event?'Reúnete, celebra, comparte. Consulta las posibilidades de nuestro salón para tu próximo encuentro.':'Una pausa sobre la Ciudad Blanca. Descubre la terraza de Chikan y consulta cómo disfrutarla.',event?'Meet, celebrate and share. Explore the possibilities of our venue for your next gathering.':'A pause above the White City. Discover Chikan’s rooftop and ask how to enjoy it.')}/><CoverPhoto locale={locale} area={tr(locale,event?'el salón de eventos':'la terraza',event?'the event venue':'the rooftop')} photo={event?{url:eventosPhoto,alt_es:'Sala de eventos con mesas y sillas',alt_en:'Event room with tables and chairs'}:{url:rooftopDiaPhoto,alt_es:'Terraza de Chikan Hoteles con piscina y vista al Misti',alt_en:'Chikan Hoteles rooftop with pool and Misti view'}} className="experience-wide"/>{areaPhotos.length>1&&<div className="experience-photo-strip">{areaPhotos.slice(1,5).map(photo=><img key={photo.id} src={photo.url} alt={tr(locale,photo.alt_es,photo.alt_en)} loading="lazy"/>)}</div>}<div className="experience-detail"><div><Eyebrow>{tr(locale,event?'UN ENCUENTRO A TU MEDIDA':'UNA PAUSA EN LAS ALTURAS',event?'A GATHERING YOUR WAY':'A PAUSE ABOVE THE CITY')}</Eyebrow><h2>{tr(locale,event?'Hagamos espacio\npara tu idea.':'El momento de\nbajar el ritmo.',event?'Make room\nfor your idea.':'A moment\nto slow down.')}</h2><p>{event?tr(locale,hotel.settings.events_es||'Cuéntanos la fecha, el número de asistentes y lo que necesitas. Nuestro equipo te ayudará a conocer las opciones del salón.',hotel.settings.events_en||'Tell us the date, number of attendees and what you need. Our team will help you explore the venue’s options.'):tr(locale,hotel.settings.terrace_es||'Desayuno y vistas de Arequipa: consulta las opciones de la terraza directamente con nuestro equipo.',hotel.settings.terrace_en||'Breakfast and views of Arequipa: ask our team about the rooftop options.')}</p><div className="info-list">{event?<><p><Users size={20}/><span>{tr(locale,'Aforo','Capacity')}<b>{tr(locale,'Hasta 40 personas','Up to 40 people')}</b></span></p><p><CalendarDays size={20}/><span>{tr(locale,'Disponibilidad y equipamiento','Availability & equipment')}<b>{tr(locale,'Consulta con nuestro equipo','Ask our team')}</b></span></p></>:<><p><Sunrise size={20}/><span>{tr(locale,'Horarios de la terraza','Rooftop opening times')}<b>{tr(locale,'Por confirmar','To be confirmed')}</b></span></p><p><Coffee size={20}/><span>{tr(locale,'Opciones de desayuno','Breakfast options')}<b>{tr(locale,'Por confirmar','To be confirmed')}</b></span></p></>}</div><p className="fine-print">{tr(locale,'La reserva queda registrada como pendiente de pago y sujeta a confirmación de disponibilidad.','The reservation is registered as pending payment and subject to availability confirmation.')}</p></div><ExperienceBookingForm locale={locale} kind={kind}/></div></div>;
}
export function Contact({locale}:{locale:Locale}) {
 const {data:hotel}=useSuspenseQuery(hotelQuery());
 const address=hotel.settings.address||hotelAddress;
 const mapQuery=encodeURIComponent(`Chikan Hoteles, ${address}, Perú`);
 const mapLink=`https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
 return <div className="page-container"><SectionTitle locale={locale} eyebrow={tr(locale,'NOS ENCONTRAMOS EN AREQUIPA','FIND US IN AREQUIPA')} title={tr(locale,'Estamos cerca.','We’re right here.')} text={tr(locale,'Tu próximo viaje empieza con una conversación. Escríbenos y prepara tu llegada a Chikan.','Your next journey begins with a conversation. Get in touch and plan your arrival at Chikan.')}/><div className="contact-grid"><div className="contact-card"><MapPin size={30} strokeWidth={1}/><h2>Chikan Hoteles</h2><p>Arequipa, Perú</p><p>{address}</p><div className="contact-rule"/><span className="eyebrow">WHATSAPP / {tr(locale,'TELÉFONO','PHONE')}</span><a className="contact-phone" href="tel:+51958344910">+51 958 344 910</a>{hotel.settings.reception_email&&<a className="text-link" href={`mailto:${hotel.settings.reception_email}`}>{hotel.settings.reception_email}</a>}<a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">{tr(locale,'Escríbenos por WhatsApp','Message us on WhatsApp')}<ArrowUpRight size={18}/></a><h3>{tr(locale,'Cómo llegar','Getting here')}</h3><p>{tr(locale,'Escríbenos si necesitas indicaciones para llegar.','Message us if you need directions to get here.')}</p></div><div className="location-map">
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
