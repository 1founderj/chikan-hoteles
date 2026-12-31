import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Maximize2 } from 'lucide-react';
import { hotelQuery } from '@/lib/hotel.query';
import { type Locale, tr } from '@/lib/hotel';
import { GALLERY_HIDDEN_PATHS } from '@/lib/gallery-curation';
import { SectionTitle } from './ui';
import { PhotoLightbox } from './photo-lightbox';

export function Gallery({ locale, area }: { locale: Locale; area: string }) {
  const { data: hotel } = useSuspenseQuery(hotelQuery());
  const [active, setActive] = useState<number | null>(null);

  const allCategories = [
    ['todos', 'Todos', 'All'],
    ['casona', 'La casona', 'The house'],
    ['habitaciones', 'Habitaciones', 'Rooms'],
    ['terraza', 'Terraza', 'Rooftop'],
    ['desayuno', 'Desayuno', 'Breakfast'],
    ['eventos', 'Eventos', 'Events'],
  ] as const;
  // Only the gallery hides vertical and out-of-focus photos; rooms and spaces keep them.
  const available = hotel.photos.filter((photo) => photo.url && !GALLERY_HIDDEN_PATHS.has(photo.storage_path));
  const categories = allCategories.filter(([slug]) => slug === 'todos' || available.some((photo) => photo.area === slug));
  const selected = categories.some(([slug]) => slug === area) ? area : 'todos';
  const photos = available.filter((photo) => selected === 'todos' || photo.area === selected);

  useEffect(() => {
    setActive(null);
  }, [selected]);

  const caption = (photo: { alt_es: string; alt_en: string }) => tr(locale, photo.alt_es, photo.alt_en);

  return (
    <div className="page-container">
      <SectionTitle
        locale={locale}
        eyebrow={tr(locale, 'UN VISTAZO A CHIKAN', 'A GLIMPSE OF CHIKAN')}
        title={tr(locale, 'Espacios que cuentan historias.', 'Spaces that tell stories.')}
        text={tr(locale, 'Una ventana a los lugares que harán parte de tu estancia.', 'A window into the places that will be part of your stay.')}
      />
      <div className="gallery-toolbar">
        <nav className="gallery-tabs" aria-label={tr(locale, 'Filtrar fotografías', 'Filter photos')}>
          {categories.map(([slug, es, en]) => (
            <Link
              to="/$lang/galeria"
              params={{ lang: locale }}
              search={{ area: slug }}
              className={selected === slug ? 'selected' : ''}
              key={slug}
              aria-current={selected === slug ? 'page' : undefined}
            >
              {tr(locale, es, en)}
            </Link>
          ))}
        </nav>
        <span className="gallery-count" aria-live="polite">
          {tr(locale, `${photos.length} ${photos.length === 1 ? 'fotografía' : 'fotografías'}`, `${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}`)}
        </span>
      </div>
      {photos.length ? (
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <figure className="gallery-card" key={photo.id}>
              <button
                type="button"
                className="gallery-button"
                onClick={() => setActive(index)}
                aria-label={tr(locale, `Ampliar ${caption(photo)}`, `Enlarge ${caption(photo)}`)}
              >
                <img
                  src={photo.url}
                  alt={caption(photo)}
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={1067}
                  className="gallery-photo"
                />
                <span className="gallery-caption">
                  <span>{caption(photo)}</span>
                  <Maximize2 size={16} className="gallery-caption-icon" aria-hidden="true" />
                </span>
              </button>
            </figure>
          ))}
        </div>
      ) : (
        <div className="notice">
          <span className="notice-dot" />
          {tr(locale, 'No hay fotografías disponibles en esta categoría.', 'No photos are available in this category.')}
        </div>
      )}
      <PhotoLightbox
        photos={photos}
        index={active}
        onIndexChange={setActive}
        onClose={() => setActive(null)}
        locale={locale}
      />
    </div>
  );
}
