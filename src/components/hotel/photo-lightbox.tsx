import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type Locale, tr } from '@/lib/hotel';

export type LightboxPhoto = {
  id?: string;
  url: string;
  alt_es: string;
  alt_en: string;
};

/**
 * Visor de fotos reutilizable: se abre al hacer clic en una imagen y permite
 * recorrer la galería con botones, teclado (←/→/Esc) o deslizando en móvil.
 */
export function PhotoLightbox({
  photos,
  index,
  onIndexChange,
  onClose,
  locale,
}: {
  photos: LightboxPhoto[];
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  locale: Locale;
}) {
  const touchX = useRef<number | null>(null);
  const current = index === null ? null : (photos[index] ?? null);

  useEffect(() => {
    if (!current || index === null || photos.length === 0) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onIndexChange((index + 1) % photos.length);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onIndexChange((index - 1 + photos.length) % photos.length);
      }
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [current, index, photos.length, onIndexChange, onClose]);

  if (!current || index === null) return null;

  const caption = (photo: LightboxPhoto) => tr(locale, photo.alt_es, photo.alt_en);
  const step = (direction: -1 | 1) => {
    if (photos.length === 0) return;
    onIndexChange((index + direction + photos.length) % photos.length);
  };

  return (
    <div
      className="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={tr(locale, 'Fotografía ampliada', 'Expanded photo')}
      onClick={onClose}
    >
      <div
        className="gallery-lightbox-inner"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(event) => {
          touchX.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchX.current === null) return;
          const delta = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
          touchX.current = null;
          if (Math.abs(delta) > 45) step(delta < 0 ? 1 : -1);
        }}
      >
        <div className="lightbox-stage">
          {photos.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav-prev"
              onClick={() => step(-1)}
              aria-label={tr(locale, 'Fotografía anterior', 'Previous photo')}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}
          <img key={current.url} src={current.url} alt={caption(current)} />
          {photos.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav-next"
              onClick={() => step(1)}
              aria-label={tr(locale, 'Fotografía siguiente', 'Next photo')}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="gallery-lightbox-bar">
          <div className="gallery-lightbox-caption">
            <strong>{caption(current)}</strong>
            <span>{index + 1} / {photos.length}</span>
          </div>
          <div className="gallery-lightbox-actions">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={tr(locale, 'Fotografía anterior', 'Previous photo')}
              disabled={photos.length < 2}
            >
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={tr(locale, 'Fotografía siguiente', 'Next photo')}
              disabled={photos.length < 2}
            >
              <ChevronRight size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={tr(locale, 'Cerrar', 'Close')}
              autoFocus
            >
              <X size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
        {photos.length > 1 && (
          <div className="lightbox-thumbs" role="tablist" aria-label={tr(locale, 'Fotografías', 'Photos')}>
            {photos.map((photo, i) => (
              <button
                type="button"
                key={photo.id ?? photo.url}
                className={i === index ? 'selected' : ''}
                onClick={() => onIndexChange(i)}
                aria-label={tr(locale, `Ver fotografía ${i + 1} de ${photos.length}`, `View photo ${i + 1} of ${photos.length}`)}
                aria-current={i === index ? 'true' : undefined}
              >
                <img src={photo.url} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
