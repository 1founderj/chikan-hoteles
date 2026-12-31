import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PhotoLightbox, type LightboxPhoto } from '@/components/hotel/photo-lightbox';

const photos: LightboxPhoto[] = [
  { id: '1', url: '/uno.webp', alt_es: 'Habitación uno', alt_en: 'Room one' },
  { id: '2', url: '/dos.webp', alt_es: 'Habitación dos', alt_en: 'Room two' },
  { id: '3', url: '/tres.webp', alt_es: 'Baño', alt_en: 'Bathroom' },
];

function Harness() {
  const [index, setIndex] = useState<number | null>(0);
  return (
    <PhotoLightbox
      photos={photos}
      index={index}
      onIndexChange={setIndex}
      onClose={() => setIndex(null)}
      locale="es"
    />
  );
}

describe('PhotoLightbox', () => {
  it('shows the selected photo and lets the visitor move between photos', () => {
    render(<Harness />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Habitación uno' })).toBeInTheDocument();

    fireEvent.click(screen.getAllByLabelText('Fotografía siguiente')[0]!);
    expect(screen.getByRole('img', { name: 'Habitación dos' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(screen.getByRole('img', { name: 'Habitación uno' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
