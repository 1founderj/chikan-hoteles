export type TourPhoto = { src: string; altEs: string; altEn: string };
export type TourVariant = { slug: string; titleEs: string; titleEn: string; detailEs: string; detailEn: string };
export type Tour = {
  slug: string;
  eyebrowEs: string;
  eyebrowEn: string;
  titleEs: string;
  titleEn: string;
  metaEs: string;
  metaEn: string;
  descriptionEs: string;
  descriptionEn: string;
  photos: TourPhoto[];
  variants: TourVariant[];
  // Rates are pending confirmation. When set, the booking form can charge the selected amount.
  pricePenCents: number | null;
  priceUsdCents: number | null;
  maxPeople: number;
};

const photosFor = (slug: string, altEs: string, altEn: string): TourPhoto[] =>
  Array.from({ length: 5 }, (_, index) => ({
    src: `/paseos/${slug}/${slug}-${String(index + 1).padStart(2, '0')}.webp`,
    altEs,
    altEn,
  }));

export const tours: Tour[] = [
  {
    slug: 'ruta-del-sillar',
    eyebrowEs: 'CIUDAD DE AREQUIPA',
    eyebrowEn: 'AREQUIPA CITY',
    titleEs: 'Ruta del Sillar',
    titleEn: 'Sillar Route',
    metaEs: '4 horas · Salidas 9:00 y 14:00',
    metaEn: '4 hours · Departures 9:00 and 14:00',
    descriptionEs: 'Paseo de 4 horas por la Ruta del Sillar, con salidas a las 9:00 y 14:00.',
    descriptionEn: '4-hour tour along the Sillar Route, with departures at 9:00 and 14:00.',
    photos: photosFor('ruta-del-sillar', 'Ruta del Sillar, Arequipa', 'Sillar Route, Arequipa'),
    variants: [],
    pricePenCents: null,
    priceUsdCents: null,
    maxPeople: 20,
  },
  {
    slug: 'campina',
    eyebrowEs: 'CIUDAD DE AREQUIPA',
    eyebrowEn: 'AREQUIPA CITY',
    titleEs: 'Campiña Tour',
    titleEn: 'Countryside Tour',
    metaEs: '4 horas · Salidas 9:00 y 14:00',
    metaEn: '4 hours · Departures 9:00 and 14:00',
    descriptionEs: 'Paseo de 4 horas por la campiña arequipeña, con salidas a las 9:00 y 14:00.',
    descriptionEn: '4-hour tour through the Arequipa countryside, with departures at 9:00 and 14:00.',
    photos: photosFor('campina', 'Campiña Tour, Arequipa', 'Countryside Tour, Arequipa'),
    variants: [],
    pricePenCents: null,
    priceUsdCents: null,
    maxPeople: 20,
  },
  {
    slug: 'salinas-aguada-blanca',
    eyebrowEs: 'NATURALEZA',
    eyebrowEn: 'NATURE',
    titleEs: 'Salinas Aguada Blanca',
    titleEn: 'Salinas Aguada Blanca',
    metaEs: 'De 6:00 a. m. a 1:30 p. m.',
    metaEn: 'From 6:00 am to 1:30 pm',
    descriptionEs: 'Paseo a Salinas Aguada Blanca, de 6:00 a. m. a 1:30 p. m.',
    descriptionEn: 'Tour to Salinas Aguada Blanca, from 6:00 am to 1:30 pm.',
    photos: photosFor('salinas-aguada-blanca', 'Salinas Aguada Blanca, Arequipa', 'Salinas Aguada Blanca, Arequipa'),
    variants: [],
    pricePenCents: null,
    priceUsdCents: null,
    maxPeople: 20,
  },
  {
    slug: 'colca',
    eyebrowEs: 'CAÑÓN DEL COLCA',
    eyebrowEn: 'COLCA CANYON',
    titleEs: 'Cañón del Colca',
    titleEn: 'Colca Canyon',
    metaEs: 'Full Day · 2 días · 3 días',
    metaEn: 'Full Day · 2 days · 3 days',
    descriptionEs: 'Programas al Cañón del Colca: Full Day y opciones de 2 y 3 días.',
    descriptionEn: 'Colca Canyon programs: Full Day and 2- and 3-day options.',
    photos: photosFor('colca', 'Cañón del Colca, Arequipa', 'Colca Canyon, Arequipa'),
    variants: [
      { slug: 'full-day', titleEs: 'Full Day', titleEn: 'Full Day', detailEs: '1 día', detailEn: '1 day' },
      { slug: 'dos-dias-chivay', titleEs: '2 días convencional', titleEn: '2-day conventional', detailEs: 'Durmiendo en Chivay', detailEn: 'Overnight in Chivay' },
      { slug: 'dos-dias-chivay-puno', titleEs: '2 días convencional', titleEn: '2-day conventional', detailEs: 'Durmiendo en Chivay y terminando en Puno', detailEn: 'Overnight in Chivay and ending in Puno' },
      { slug: 'colca-trek-2d1n', titleEs: 'Colca Trek', titleEn: 'Colca Trek', detailEs: '2 días · 1 noche', detailEn: '2 days · 1 night' },
      { slug: 'colca-trekking-3d2n', titleEs: 'Colca Trekking', titleEn: 'Colca Trekking', detailEs: '3 días · 2 noches', detailEn: '3 days · 2 nights' },
    ],
    pricePenCents: null,
    priceUsdCents: null,
    maxPeople: 20,
  },
];

export function getTour(slug: string) {
  return tours.find((tour) => tour.slug === slug);
}
