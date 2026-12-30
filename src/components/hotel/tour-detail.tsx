import { Link } from '@tanstack/react-router';
import { type Locale, tr } from '@/lib/hotel';
import { getTour } from '@/lib/tours';
import { SectionTitle } from './ui';
import { TourBookingForm } from './tour-booking';

export function TourDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const tour = getTour(slug);
  if (!tour) {
    return (
      <div className="page-container empty-state">
        <h1>{tr(locale, 'Paseo no encontrado', 'Tour not found')}</h1>
        <Link to="/$lang/paseos" params={{ lang: locale }} className="button-primary">
          {tr(locale, 'Ver paseos', 'View tours')}
        </Link>
      </div>
    );
  }
  const cover = tour.photos[0];
  return (
    <div className="page-container">
      <div className="breadcrumb">
        <Link to="/$lang/paseos" params={{ lang: locale }}>{tr(locale, 'Paseos', 'Tours')}</Link>
        <span>/</span>
        <span>{tr(locale, tour.titleEs, tour.titleEn)}</span>
      </div>
      <SectionTitle
        locale={locale}
        eyebrow={tr(locale, tour.eyebrowEs, tour.eyebrowEn)}
        title={tr(locale, tour.titleEs, tour.titleEn)}
        text={tr(locale, tour.descriptionEs, tour.descriptionEn)}
      />
      <div className="tour-detail-grid">
        <div className="tour-detail-gallery">
          {cover && (
            <img
              src={cover.src}
              alt={tr(locale, cover.altEs, cover.altEn)}
              className="tour-detail-main"
              loading="lazy"
            />
          )}
          <div className="tour-gallery">
            {tour.photos.slice(1).map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={tr(locale, photo.altEs, photo.altEn)}
                loading="lazy"
              />
            ))}
          </div>
        </div>
        <div className="tour-detail-booking">
          <TourBookingForm locale={locale} tour={tour} />
        </div>
      </div>
    </div>
  );
}
