// Fotos que no se muestran en la galería pública: verticales y desenfocadas.
// Siguen disponibles en las fichas de habitaciones y espacios.
// Si añades fotos nuevas al panel, se mostrarán salvo que agregues su storage_path aquí.
export const GALLERY_HIDDEN_PATHS = new Set([
  'hotel/seed/habitaciones/habitacion-2/IMG_7116.webp', // habitacion -/IMG_7116.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-3/IMG_7107.webp', // habitacion --/IMG_7107.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-3/IMG_7109.webp', // habitacion --/IMG_7109.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-5/IMG_7146.webp', // habitacion ----/IMG_7146.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-6/IMG_7153.webp', // habitacion -----/IMG_7153.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-6/IMG_7157.webp', // habitacion -----/IMG_7157.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-7/IMG_7160.webp', // habitacion ------/IMG_7160.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-7/IMG_7162.webp', // habitacion ------/IMG_7162.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-8/IMG_7165.webp', // habitacion -------/IMG_7165.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-8/IMG_7167.webp', // habitacion -------/IMG_7167.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-9/IMG_7170.webp', // habitacion ---------/IMG_7170.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-9/IMG_7175.webp', // habitacion ---------/IMG_7175.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-10/IMG_7180.webp', // habitacion 12/IMG_7180.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-12/IMG_7205.webp', // habitacion 14/IMG_7205.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-13/IMG_7232.webp', // habitacion 15/IMG_7232.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-13/IMG_7234.webp', // habitacion 15/IMG_7234.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-13/IMG_7235.webp', // habitacion 15/IMG_7235.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-13/IMG_7238.webp', // habitacion 15/IMG_7238.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-14/IMG_7243.webp', // habitacion 16/IMG_7243.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-14/IMG_7244.webp', // habitacion 16/IMG_7244.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-14/IMG_7248.webp', // habitacion 16/IMG_7248.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-15/IMG_7255.webp', // habitacion 17/IMG_7255.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-15/IMG_7256.webp', // habitacion 17/IMG_7256.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-15/IMG_7257.webp', // habitacion 17/IMG_7257.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-15/IMG_7258.webp', // habitacion 17/IMG_7258.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-16/IMG_7261.webp', // habitacion 18/IMG_7261.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-16/IMG_7263.webp', // habitacion 18/IMG_7263.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-16/IMG_7268.webp', // habitacion 18/IMG_7268.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-16/IMG_7270.webp', // habitacion 18/IMG_7270.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-17/IMG_7276.webp', // habitacion 19/IMG_7276.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-17/IMG_7277.webp', // habitacion 19/IMG_7277.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-17/IMG_7280.webp', // habitacion 19/IMG_7280.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-18/IMG_7284.webp', // habitacion 20/IMG_7284.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-18/IMG_7291.webp', // habitacion 20/IMG_7291.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-18/IMG_7292.webp', // habitacion 20/IMG_7292.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-18/IMG_7289.webp', // habitacion 20/IMG_7289.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-19/IMG_7298.webp', // habitacion 21/IMG_7298.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-19/IMG_7300.webp', // habitacion 21/IMG_7300.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-19/IMG_7306.webp', // habitacion 21/IMG_7306.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-20/IMG_7311.webp', // habitacion 22/IMG_7311.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-20/IMG_7312.webp', // habitacion 22/IMG_7312.JPG · 1600x1067 · desenfocada
  'hotel/seed/habitaciones/habitacion-20/IMG_7321.webp', // habitacion 22/IMG_7321.JPG · 1067x1600 · vertical
  'hotel/seed/habitaciones/habitacion-21/IMG_7330.webp', // habitacion 24/IMG_7330.JPG · 1067x1600 · vertical
  'hotel/seed/casona/IMG_7214.webp', // IMG_7214.JPG · 1600x1067 · desenfocada
  'hotel/seed/casona/IMG_7215.webp', // IMG_7215.JPG · 1600x1067 · desenfocada
  'hotel/seed/casona/IMG_7219.webp', // IMG_7219.JPG · 1600x1067 · desenfocada
  'hotel/seed/casona/IMG_7228.webp', // IMG_7228.JPG · 1600x1067 · desenfocada
  'hotel/seed/terraza/IMG_7420.webp', // IMG_7420.JPG · 1600x1067 · desenfocada
  'hotel/seed/terraza/IMG_7427.webp', // IMG_7427.JPG · 1067x1600 · vertical
]);
