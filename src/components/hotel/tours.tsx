import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Clock } from 'lucide-react';
import { type Locale, tr, whatsapp } from '@/lib/hotel';
import { tours } from '@/lib/tours';
import { SectionTitle, Eyebrow, CoverPhoto } from './ui';
import arequipaPhoto from '@/assets/arequipa.webp';

export function Tours({ locale }: { locale: Locale }) {
  return (
    <div className="page-container">
      <SectionTitle
        locale={locale}
        eyebrow={tr(locale, 'EXPLORA AREQUIPA', 'EXPLORE AREQUIPA')}
        title={tr(locale, 'Paseos', 'Tours')}
        text={tr(locale, 'Ruta del Sillar, Campiña, Salinas Aguada Blanca y Cañón del Colca. Consulta horarios y disponibilidad con recepción.', 'Sillar Route, Countryside, Salinas Aguada Blanca and Colca Canyon. Ask reception about schedules and availability.')}
      />
      <CoverPhoto
        locale={locale}
        area={tr(locale, 'los paseos', 'the tours')}
        photo={{ url: arequipaPhoto, alt_es: 'Plaza de Armas de Arequipa', alt_en: 'Arequipa Plaza de Armas' }}
        className="experience-wide"
      />
      <div className="tours-grid">
        {tours.map((tour) => {
          const cover = tour.photos[0];
          if (!cover) return null;
          return (
            <Link
              className="tour-group tour-card-link"
              key={tour.slug}
              to="/$lang/paseos/$slug"
              params={{ lang: locale, slug: tour.slug }}
            >
              <div className="tour-media">
                <img src={cover.src} alt={tr(locale, cover.altEs, cover.altEn)} className="tour-main" loading="lazy" />
              </div>
              <div className="tour-body">
                <Eyebrow>{tr(locale, tour.eyebrowEs, tour.eyebrowEn)}</Eyebrow>
                <h2>{tr(locale, tour.titleEs, tour.titleEn)}</h2>
                <p className="tour-meta"><Clock size={16} />{tr(locale, tour.metaEs, tour.metaEn)}</p>
                <span className="tour-detail-link">{tr(locale, 'Ver galería y reservar', 'View gallery and book')}<ArrowUpRight size={18} /></span>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="tours-cta">
        <p className="fine-print">{tr(locale, 'Las tarifas, los cupos y las condiciones de cada paseo se confirman con recepción.', 'Rates, availability and conditions for each tour are confirmed with reception.')}</p>
        <a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">
          {tr(locale, 'Consultar disponibilidad', 'Check availability')}<ArrowUpRight size={18} />
        </a>
      </div>
    </div>
  );
}
