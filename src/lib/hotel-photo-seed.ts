// Manifest de las fotos originales del hotel preparadas para importar al panel.
// Generado automaticamente desde 101CANON; las rutas son archivos estaticos de public/.
export type HotelSeedRoom = {
  number: number;
  slug: string;
  nameEs: string;
  nameEn: string;
};

export type HotelSeedPhoto = {
  src: string;
  storagePath: string;
  area: 'casona' | 'habitaciones' | 'terraza' | 'eventos';
  room: number | null;
  altEs: string;
  altEn: string;
  sortOrder: number;
  source: string;
};

export const HOTEL_SEED_ROOMS: HotelSeedRoom[] = [
  {
    "number": 1,
    "slug": "habitacion-1",
    "nameEs": "Habitación 1 (Nombre provisional)",
    "nameEn": "Room 1 (Provisional name)"
  },
  {
    "number": 2,
    "slug": "habitacion-2",
    "nameEs": "Habitación 2 (Nombre provisional)",
    "nameEn": "Room 2 (Provisional name)"
  },
  {
    "number": 3,
    "slug": "habitacion-3",
    "nameEs": "Habitación 3 (Nombre provisional)",
    "nameEn": "Room 3 (Provisional name)"
  },
  {
    "number": 4,
    "slug": "habitacion-4",
    "nameEs": "Habitación 4 (Nombre provisional)",
    "nameEn": "Room 4 (Provisional name)"
  },
  {
    "number": 5,
    "slug": "habitacion-5",
    "nameEs": "Habitación 5 (Nombre provisional)",
    "nameEn": "Room 5 (Provisional name)"
  },
  {
    "number": 6,
    "slug": "habitacion-6",
    "nameEs": "Habitación 6 (Nombre provisional)",
    "nameEn": "Room 6 (Provisional name)"
  },
  {
    "number": 7,
    "slug": "habitacion-7",
    "nameEs": "Habitación 7 (Nombre provisional)",
    "nameEn": "Room 7 (Provisional name)"
  },
  {
    "number": 8,
    "slug": "habitacion-8",
    "nameEs": "Habitación 8 (Nombre provisional)",
    "nameEn": "Room 8 (Provisional name)"
  },
  {
    "number": 9,
    "slug": "habitacion-9",
    "nameEs": "Habitación 9 (Nombre provisional)",
    "nameEn": "Room 9 (Provisional name)"
  },
  {
    "number": 10,
    "slug": "habitacion-10",
    "nameEs": "Habitación 10 (Nombre provisional)",
    "nameEn": "Room 10 (Provisional name)"
  },
  {
    "number": 11,
    "slug": "habitacion-11",
    "nameEs": "Habitación 11 (Nombre provisional)",
    "nameEn": "Room 11 (Provisional name)"
  },
  {
    "number": 12,
    "slug": "habitacion-12",
    "nameEs": "Habitación 12 (Nombre provisional)",
    "nameEn": "Room 12 (Provisional name)"
  },
  {
    "number": 13,
    "slug": "habitacion-13",
    "nameEs": "Habitación 13 (Nombre provisional)",
    "nameEn": "Room 13 (Provisional name)"
  },
  {
    "number": 14,
    "slug": "habitacion-14",
    "nameEs": "Habitación 14 (Nombre provisional)",
    "nameEn": "Room 14 (Provisional name)"
  },
  {
    "number": 15,
    "slug": "habitacion-15",
    "nameEs": "Habitación 15 (Nombre provisional)",
    "nameEn": "Room 15 (Provisional name)"
  },
  {
    "number": 16,
    "slug": "habitacion-16",
    "nameEs": "Habitación 16 (Nombre provisional)",
    "nameEn": "Room 16 (Provisional name)"
  },
  {
    "number": 17,
    "slug": "habitacion-17",
    "nameEs": "Habitación 17 (Nombre provisional)",
    "nameEn": "Room 17 (Provisional name)"
  },
  {
    "number": 18,
    "slug": "habitacion-18",
    "nameEs": "Habitación 18 (Nombre provisional)",
    "nameEn": "Room 18 (Provisional name)"
  },
  {
    "number": 19,
    "slug": "habitacion-19",
    "nameEs": "Habitación 19 (Nombre provisional)",
    "nameEn": "Room 19 (Provisional name)"
  },
  {
    "number": 20,
    "slug": "habitacion-20",
    "nameEs": "Habitación 20 (Nombre provisional)",
    "nameEn": "Room 20 (Provisional name)"
  },
  {
    "number": 21,
    "slug": "habitacion-21",
    "nameEs": "Habitación 21 (Nombre provisional)",
    "nameEn": "Room 21 (Provisional name)"
  }
];

export const HOTEL_SEED_PHOTOS: HotelSeedPhoto[] = [
  {
    "src": "/hotel-photos/habitaciones/habitacion-1/IMG_7195.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-1/IMG_7195.webp",
    "area": "habitaciones",
    "room": 1,
    "altEs": "Habitación 1",
    "altEn": "Room 1",
    "sortOrder": 1,
    "source": "habitacion/IMG_7195.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-1/IMG_7196.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-1/IMG_7196.webp",
    "area": "habitaciones",
    "room": 1,
    "altEs": "Habitación 1",
    "altEn": "Room 1",
    "sortOrder": 2,
    "source": "habitacion/IMG_7196.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-1/IMG_7197.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-1/IMG_7197.webp",
    "area": "habitaciones",
    "room": 1,
    "altEs": "Habitación 1 · sala de estar",
    "altEn": "Room 1 sitting area",
    "sortOrder": 3,
    "source": "habitacion/IMG_7197.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-1/IMG_7199.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-1/IMG_7199.webp",
    "area": "habitaciones",
    "room": 1,
    "altEs": "Habitación 1 · sala de estar",
    "altEn": "Room 1 sitting area",
    "sortOrder": 4,
    "source": "habitacion/IMG_7199.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/IMG_7111.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/IMG_7111.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Habitación 2",
    "altEn": "Room 2",
    "sortOrder": 1,
    "source": "habitacion -/IMG_7111.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/IMG_7112.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/IMG_7112.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Habitación 2",
    "altEn": "Room 2",
    "sortOrder": 2,
    "source": "habitacion -/IMG_7112.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/IMG_7116.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/IMG_7116.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Baño de la habitación 2",
    "altEn": "Room 2 bathroom",
    "sortOrder": 3,
    "source": "habitacion -/IMG_7116.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-3/IMG_7106.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-3/IMG_7106.webp",
    "area": "habitaciones",
    "room": 3,
    "altEs": "Habitación 3",
    "altEn": "Room 3",
    "sortOrder": 1,
    "source": "habitacion --/IMG_7106.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-3/IMG_7105.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-3/IMG_7105.webp",
    "area": "habitaciones",
    "room": 3,
    "altEs": "Habitación 3",
    "altEn": "Room 3",
    "sortOrder": 2,
    "source": "habitacion --/IMG_7105.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-3/IMG_7107.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-3/IMG_7107.webp",
    "area": "habitaciones",
    "room": 3,
    "altEs": "Habitación 3",
    "altEn": "Room 3",
    "sortOrder": 3,
    "source": "habitacion --/IMG_7107.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-3/IMG_7109.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-3/IMG_7109.webp",
    "area": "habitaciones",
    "room": 3,
    "altEs": "Baño de la habitación 3",
    "altEn": "Room 3 bathroom",
    "sortOrder": 4,
    "source": "habitacion --/IMG_7109.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-4/IMG_7119.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-4/IMG_7119.webp",
    "area": "habitaciones",
    "room": 4,
    "altEs": "Habitación 4",
    "altEn": "Room 4",
    "sortOrder": 1,
    "source": "habitacion ---/IMG_7119.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-4/IMG_7121.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-4/IMG_7121.webp",
    "area": "habitaciones",
    "room": 4,
    "altEs": "Habitación 4",
    "altEn": "Room 4",
    "sortOrder": 2,
    "source": "habitacion ---/IMG_7121.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-4/IMG_7126.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-4/IMG_7126.webp",
    "area": "habitaciones",
    "room": 4,
    "altEs": "Habitación 4",
    "altEn": "Room 4",
    "sortOrder": 3,
    "source": "habitacion ---/IMG_7126.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-4/IMG_7134.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-4/IMG_7134.webp",
    "area": "habitaciones",
    "room": 4,
    "altEs": "Baño de la habitación 4",
    "altEn": "Room 4 bathroom",
    "sortOrder": 4,
    "source": "habitacion ---/IMG_7134.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-5/IMG_7136.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-5/IMG_7136.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación 5",
    "altEn": "Room 5",
    "sortOrder": 1,
    "source": "habitacion ----/IMG_7136.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-5/IMG_7139.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-5/IMG_7139.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación 5 · sala de estar",
    "altEn": "Room 5 sitting area",
    "sortOrder": 2,
    "source": "habitacion ----/IMG_7139.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-5/IMG_7141.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-5/IMG_7141.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación 5",
    "altEn": "Room 5",
    "sortOrder": 3,
    "source": "habitacion ----/IMG_7141.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-5/IMG_7146.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-5/IMG_7146.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Baño de la habitación 5",
    "altEn": "Room 5 bathroom",
    "sortOrder": 4,
    "source": "habitacion ----/IMG_7146.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-6/IMG_7150.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-6/IMG_7150.webp",
    "area": "habitaciones",
    "room": 6,
    "altEs": "Habitación 6",
    "altEn": "Room 6",
    "sortOrder": 1,
    "source": "habitacion -----/IMG_7150.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-6/IMG_7151.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-6/IMG_7151.webp",
    "area": "habitaciones",
    "room": 6,
    "altEs": "Habitación 6",
    "altEn": "Room 6",
    "sortOrder": 2,
    "source": "habitacion -----/IMG_7151.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-6/IMG_7153.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-6/IMG_7153.webp",
    "area": "habitaciones",
    "room": 6,
    "altEs": "Habitación 6",
    "altEn": "Room 6",
    "sortOrder": 3,
    "source": "habitacion -----/IMG_7153.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-6/IMG_7157.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-6/IMG_7157.webp",
    "area": "habitaciones",
    "room": 6,
    "altEs": "Baño de la habitación 6",
    "altEn": "Room 6 bathroom",
    "sortOrder": 4,
    "source": "habitacion -----/IMG_7157.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-7/IMG_7161.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-7/IMG_7161.webp",
    "area": "habitaciones",
    "room": 7,
    "altEs": "Habitación 7",
    "altEn": "Room 7",
    "sortOrder": 1,
    "source": "habitacion ------/IMG_7161.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-7/IMG_7160.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-7/IMG_7160.webp",
    "area": "habitaciones",
    "room": 7,
    "altEs": "Habitación 7",
    "altEn": "Room 7",
    "sortOrder": 2,
    "source": "habitacion ------/IMG_7160.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-7/IMG_7162.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-7/IMG_7162.webp",
    "area": "habitaciones",
    "room": 7,
    "altEs": "Baño de la habitación 7",
    "altEn": "Room 7 bathroom",
    "sortOrder": 3,
    "source": "habitacion ------/IMG_7162.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-8/IMG_7164.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-8/IMG_7164.webp",
    "area": "habitaciones",
    "room": 8,
    "altEs": "Habitación 8",
    "altEn": "Room 8",
    "sortOrder": 1,
    "source": "habitacion -------/IMG_7164.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-8/IMG_7165.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-8/IMG_7165.webp",
    "area": "habitaciones",
    "room": 8,
    "altEs": "Habitación 8",
    "altEn": "Room 8",
    "sortOrder": 2,
    "source": "habitacion -------/IMG_7165.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-8/IMG_7167.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-8/IMG_7167.webp",
    "area": "habitaciones",
    "room": 8,
    "altEs": "Baño de la habitación 8",
    "altEn": "Room 8 bathroom",
    "sortOrder": 3,
    "source": "habitacion -------/IMG_7167.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-9/IMG_7172.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-9/IMG_7172.webp",
    "area": "habitaciones",
    "room": 9,
    "altEs": "Habitación 9",
    "altEn": "Room 9",
    "sortOrder": 1,
    "source": "habitacion ---------/IMG_7172.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-9/IMG_7173.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-9/IMG_7173.webp",
    "area": "habitaciones",
    "room": 9,
    "altEs": "Habitación 9",
    "altEn": "Room 9",
    "sortOrder": 2,
    "source": "habitacion ---------/IMG_7173.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-9/IMG_7170.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-9/IMG_7170.webp",
    "area": "habitaciones",
    "room": 9,
    "altEs": "Habitación 9",
    "altEn": "Room 9",
    "sortOrder": 3,
    "source": "habitacion ---------/IMG_7170.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-9/IMG_7175.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-9/IMG_7175.webp",
    "area": "habitaciones",
    "room": 9,
    "altEs": "Baño de la habitación 9",
    "altEn": "Room 9 bathroom",
    "sortOrder": 4,
    "source": "habitacion ---------/IMG_7175.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-10/IMG_7179.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-10/IMG_7179.webp",
    "area": "habitaciones",
    "room": 10,
    "altEs": "Habitación 10",
    "altEn": "Room 10",
    "sortOrder": 1,
    "source": "habitacion 12/IMG_7179.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-10/IMG_7180.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-10/IMG_7180.webp",
    "area": "habitaciones",
    "room": 10,
    "altEs": "Habitación 10",
    "altEn": "Room 10",
    "sortOrder": 2,
    "source": "habitacion 12/IMG_7180.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-10/IMG_7183.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-10/IMG_7183.webp",
    "area": "habitaciones",
    "room": 10,
    "altEs": "Baño de la habitación 10",
    "altEn": "Room 10 bathroom",
    "sortOrder": 3,
    "source": "habitacion 12/IMG_7183.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-11/IMG_7190.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-11/IMG_7190.webp",
    "area": "habitaciones",
    "room": 11,
    "altEs": "Habitación 11",
    "altEn": "Room 11",
    "sortOrder": 1,
    "source": "habitacion 13/IMG_7190.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-11/IMG_7193.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-11/IMG_7193.webp",
    "area": "habitaciones",
    "room": 11,
    "altEs": "Habitación 11",
    "altEn": "Room 11",
    "sortOrder": 2,
    "source": "habitacion 13/IMG_7193.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-11/IMG_7194.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-11/IMG_7194.webp",
    "area": "habitaciones",
    "room": 11,
    "altEs": "Habitación 11",
    "altEn": "Room 11",
    "sortOrder": 3,
    "source": "habitacion 13/IMG_7194.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-12/IMG_7208.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-12/IMG_7208.webp",
    "area": "habitaciones",
    "room": 12,
    "altEs": "Habitación 12",
    "altEn": "Room 12",
    "sortOrder": 1,
    "source": "habitacion 14/IMG_7208.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-12/IMG_7205.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-12/IMG_7205.webp",
    "area": "habitaciones",
    "room": 12,
    "altEs": "Habitación 12",
    "altEn": "Room 12",
    "sortOrder": 2,
    "source": "habitacion 14/IMG_7205.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-12/IMG_7207.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-12/IMG_7207.webp",
    "area": "habitaciones",
    "room": 12,
    "altEs": "Habitación 12 · escritorio",
    "altEn": "Room 12 desk",
    "sortOrder": 3,
    "source": "habitacion 14/IMG_7207.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-12/IMG_7212.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-12/IMG_7212.webp",
    "area": "habitaciones",
    "room": 12,
    "altEs": "Habitación 12",
    "altEn": "Room 12",
    "sortOrder": 4,
    "source": "habitacion 14/IMG_7212.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-13/IMG_7232.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-13/IMG_7232.webp",
    "area": "habitaciones",
    "room": 13,
    "altEs": "Habitación 13",
    "altEn": "Room 13",
    "sortOrder": 1,
    "source": "habitacion 15/IMG_7232.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-13/IMG_7234.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-13/IMG_7234.webp",
    "area": "habitaciones",
    "room": 13,
    "altEs": "Habitación 13",
    "altEn": "Room 13",
    "sortOrder": 2,
    "source": "habitacion 15/IMG_7234.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-13/IMG_7235.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-13/IMG_7235.webp",
    "area": "habitaciones",
    "room": 13,
    "altEs": "Habitación 13",
    "altEn": "Room 13",
    "sortOrder": 3,
    "source": "habitacion 15/IMG_7235.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-13/IMG_7238.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-13/IMG_7238.webp",
    "area": "habitaciones",
    "room": 13,
    "altEs": "Baño de la habitación 13",
    "altEn": "Room 13 bathroom",
    "sortOrder": 4,
    "source": "habitacion 15/IMG_7238.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-14/IMG_7242.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-14/IMG_7242.webp",
    "area": "habitaciones",
    "room": 14,
    "altEs": "Habitación 14",
    "altEn": "Room 14",
    "sortOrder": 1,
    "source": "habitacion 16/IMG_7242.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-14/IMG_7243.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-14/IMG_7243.webp",
    "area": "habitaciones",
    "room": 14,
    "altEs": "Habitación 14",
    "altEn": "Room 14",
    "sortOrder": 2,
    "source": "habitacion 16/IMG_7243.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-14/IMG_7244.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-14/IMG_7244.webp",
    "area": "habitaciones",
    "room": 14,
    "altEs": "Habitación 14",
    "altEn": "Room 14",
    "sortOrder": 3,
    "source": "habitacion 16/IMG_7244.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-14/IMG_7248.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-14/IMG_7248.webp",
    "area": "habitaciones",
    "room": 14,
    "altEs": "Baño de la habitación 14",
    "altEn": "Room 14 bathroom",
    "sortOrder": 4,
    "source": "habitacion 16/IMG_7248.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-15/IMG_7255.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-15/IMG_7255.webp",
    "area": "habitaciones",
    "room": 15,
    "altEs": "Habitación 15",
    "altEn": "Room 15",
    "sortOrder": 1,
    "source": "habitacion 17/IMG_7255.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-15/IMG_7256.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-15/IMG_7256.webp",
    "area": "habitaciones",
    "room": 15,
    "altEs": "Habitación 15",
    "altEn": "Room 15",
    "sortOrder": 2,
    "source": "habitacion 17/IMG_7256.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-15/IMG_7257.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-15/IMG_7257.webp",
    "area": "habitaciones",
    "room": 15,
    "altEs": "Habitación 15",
    "altEn": "Room 15",
    "sortOrder": 3,
    "source": "habitacion 17/IMG_7257.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-15/IMG_7258.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-15/IMG_7258.webp",
    "area": "habitaciones",
    "room": 15,
    "altEs": "Baño de la habitación 15",
    "altEn": "Room 15 bathroom",
    "sortOrder": 4,
    "source": "habitacion 17/IMG_7258.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-16/IMG_7261.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-16/IMG_7261.webp",
    "area": "habitaciones",
    "room": 16,
    "altEs": "Habitación 16",
    "altEn": "Room 16",
    "sortOrder": 1,
    "source": "habitacion 18/IMG_7261.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-16/IMG_7263.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-16/IMG_7263.webp",
    "area": "habitaciones",
    "room": 16,
    "altEs": "Habitación 16",
    "altEn": "Room 16",
    "sortOrder": 2,
    "source": "habitacion 18/IMG_7263.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-16/IMG_7268.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-16/IMG_7268.webp",
    "area": "habitaciones",
    "room": 16,
    "altEs": "Habitación 16",
    "altEn": "Room 16",
    "sortOrder": 3,
    "source": "habitacion 18/IMG_7268.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-16/IMG_7270.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-16/IMG_7270.webp",
    "area": "habitaciones",
    "room": 16,
    "altEs": "Baño de la habitación 16",
    "altEn": "Room 16 bathroom",
    "sortOrder": 4,
    "source": "habitacion 18/IMG_7270.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-17/IMG_7276.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-17/IMG_7276.webp",
    "area": "habitaciones",
    "room": 17,
    "altEs": "Habitación 17",
    "altEn": "Room 17",
    "sortOrder": 1,
    "source": "habitacion 19/IMG_7276.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-17/IMG_7277.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-17/IMG_7277.webp",
    "area": "habitaciones",
    "room": 17,
    "altEs": "Habitación 17",
    "altEn": "Room 17",
    "sortOrder": 2,
    "source": "habitacion 19/IMG_7277.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-17/IMG_7281.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-17/IMG_7281.webp",
    "area": "habitaciones",
    "room": 17,
    "altEs": "Balcón de la habitación 17",
    "altEn": "Room 17 balcony",
    "sortOrder": 3,
    "source": "habitacion 19/IMG_7281.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-17/IMG_7280.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-17/IMG_7280.webp",
    "area": "habitaciones",
    "room": 17,
    "altEs": "Baño de la habitación 17",
    "altEn": "Room 17 bathroom",
    "sortOrder": 4,
    "source": "habitacion 19/IMG_7280.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/IMG_7284.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/IMG_7284.webp",
    "area": "habitaciones",
    "room": 18,
    "altEs": "Habitación 18",
    "altEn": "Room 18",
    "sortOrder": 1,
    "source": "habitacion 20/IMG_7284.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/IMG_7291.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/IMG_7291.webp",
    "area": "habitaciones",
    "room": 18,
    "altEs": "Habitación 18",
    "altEn": "Room 18",
    "sortOrder": 2,
    "source": "habitacion 20/IMG_7291.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/IMG_7292.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/IMG_7292.webp",
    "area": "habitaciones",
    "room": 18,
    "altEs": "Habitación 18",
    "altEn": "Room 18",
    "sortOrder": 3,
    "source": "habitacion 20/IMG_7292.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/IMG_7289.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/IMG_7289.webp",
    "area": "habitaciones",
    "room": 18,
    "altEs": "Baño de la habitación 18",
    "altEn": "Room 18 bathroom",
    "sortOrder": 4,
    "source": "habitacion 20/IMG_7289.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-19/IMG_7298.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-19/IMG_7298.webp",
    "area": "habitaciones",
    "room": 19,
    "altEs": "Habitación 19",
    "altEn": "Room 19",
    "sortOrder": 1,
    "source": "habitacion 21/IMG_7298.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-19/IMG_7299.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-19/IMG_7299.webp",
    "area": "habitaciones",
    "room": 19,
    "altEs": "Habitación 19",
    "altEn": "Room 19",
    "sortOrder": 2,
    "source": "habitacion 21/IMG_7299.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-19/IMG_7300.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-19/IMG_7300.webp",
    "area": "habitaciones",
    "room": 19,
    "altEs": "Habitación 19",
    "altEn": "Room 19",
    "sortOrder": 3,
    "source": "habitacion 21/IMG_7300.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-19/IMG_7306.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-19/IMG_7306.webp",
    "area": "habitaciones",
    "room": 19,
    "altEs": "Baño de la habitación 19",
    "altEn": "Room 19 bathroom",
    "sortOrder": 4,
    "source": "habitacion 21/IMG_7306.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-20/IMG_7311.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-20/IMG_7311.webp",
    "area": "habitaciones",
    "room": 20,
    "altEs": "Habitación 20",
    "altEn": "Room 20",
    "sortOrder": 1,
    "source": "habitacion 22/IMG_7311.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-20/IMG_7312.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-20/IMG_7312.webp",
    "area": "habitaciones",
    "room": 20,
    "altEs": "Habitación 20",
    "altEn": "Room 20",
    "sortOrder": 2,
    "source": "habitacion 22/IMG_7312.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-20/IMG_7314.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-20/IMG_7314.webp",
    "area": "habitaciones",
    "room": 20,
    "altEs": "Habitación 20",
    "altEn": "Room 20",
    "sortOrder": 3,
    "source": "habitacion 22/IMG_7314.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-20/IMG_7321.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-20/IMG_7321.webp",
    "area": "habitaciones",
    "room": 20,
    "altEs": "Baño de la habitación 20",
    "altEn": "Room 20 bathroom",
    "sortOrder": 4,
    "source": "habitacion 22/IMG_7321.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-21/IMG_7325.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-21/IMG_7325.webp",
    "area": "habitaciones",
    "room": 21,
    "altEs": "Habitación 21",
    "altEn": "Room 21",
    "sortOrder": 1,
    "source": "habitacion 24/IMG_7325.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-21/IMG_7326.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-21/IMG_7326.webp",
    "area": "habitaciones",
    "room": 21,
    "altEs": "Habitación 21",
    "altEn": "Room 21",
    "sortOrder": 2,
    "source": "habitacion 24/IMG_7326.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-21/IMG_7328.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-21/IMG_7328.webp",
    "area": "habitaciones",
    "room": 21,
    "altEs": "Habitación 21",
    "altEn": "Room 21",
    "sortOrder": 3,
    "source": "habitacion 24/IMG_7328.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-21/IMG_7330.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-21/IMG_7330.webp",
    "area": "habitaciones",
    "room": 21,
    "altEs": "Baño de la habitación 21",
    "altEn": "Room 21 bathroom",
    "sortOrder": 4,
    "source": "habitacion 24/IMG_7330.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7202.webp",
    "storagePath": "hotel/seed/casona/IMG_7202.webp",
    "area": "casona",
    "room": null,
    "altEs": "Patio interior de Chikan Hoteles",
    "altEn": "Chikan Hoteles inner courtyard",
    "sortOrder": 1,
    "source": "IMG_7202.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7204.webp",
    "storagePath": "hotel/seed/casona/IMG_7204.webp",
    "area": "casona",
    "room": null,
    "altEs": "Zona de estar en el patio interior",
    "altEn": "Sitting area in the inner courtyard",
    "sortOrder": 2,
    "source": "IMG_7204.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7214.webp",
    "storagePath": "hotel/seed/casona/IMG_7214.webp",
    "area": "casona",
    "room": null,
    "altEs": "Recepción de Chikan Hoteles",
    "altEn": "Chikan Hoteles reception",
    "sortOrder": 3,
    "source": "IMG_7214.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7215.webp",
    "storagePath": "hotel/seed/casona/IMG_7215.webp",
    "area": "casona",
    "room": null,
    "altEs": "Lobby y pasillo de la casona",
    "altEn": "Lobby and hallway of the house",
    "sortOrder": 4,
    "source": "IMG_7215.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7217.webp",
    "storagePath": "hotel/seed/casona/IMG_7217.webp",
    "area": "casona",
    "room": null,
    "altEs": "Muro de sillar con arte",
    "altEn": "Sillar stone wall with art",
    "sortOrder": 5,
    "source": "IMG_7217.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7219.webp",
    "storagePath": "hotel/seed/casona/IMG_7219.webp",
    "area": "casona",
    "room": null,
    "altEs": "Sala de espera junto a recepción",
    "altEn": "Waiting area by reception",
    "sortOrder": 6,
    "source": "IMG_7219.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7222.webp",
    "storagePath": "hotel/seed/casona/IMG_7222.webp",
    "area": "casona",
    "room": null,
    "altEs": "Salón principal de la casona",
    "altEn": "Main living room of the house",
    "sortOrder": 7,
    "source": "IMG_7222.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7224.webp",
    "storagePath": "hotel/seed/casona/IMG_7224.webp",
    "area": "casona",
    "room": null,
    "altEs": "Salón con pinturas",
    "altEn": "Living room with paintings",
    "sortOrder": 8,
    "source": "IMG_7224.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7225.webp",
    "storagePath": "hotel/seed/casona/IMG_7225.webp",
    "area": "casona",
    "room": null,
    "altEs": "Detalle de las pinturas del salón",
    "altEn": "Detail of the living room paintings",
    "sortOrder": 9,
    "source": "IMG_7225.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7226.webp",
    "storagePath": "hotel/seed/casona/IMG_7226.webp",
    "area": "casona",
    "room": null,
    "altEs": "Zona de estar de la casona",
    "altEn": "Sitting area of the house",
    "sortOrder": 10,
    "source": "IMG_7226.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7227.webp",
    "storagePath": "hotel/seed/casona/IMG_7227.webp",
    "area": "casona",
    "room": null,
    "altEs": "Sofá del salón principal",
    "altEn": "Sofa in the main living room",
    "sortOrder": 11,
    "source": "IMG_7227.JPG"
  },
  {
    "src": "/hotel-photos/casona/IMG_7228.webp",
    "storagePath": "hotel/seed/casona/IMG_7228.webp",
    "area": "casona",
    "room": null,
    "altEs": "Pintura religiosa en la casona",
    "altEn": "Religious painting in the house",
    "sortOrder": 12,
    "source": "IMG_7228.JPG"
  },
  {
    "src": "/hotel-photos/eventos/IMG_7332.webp",
    "storagePath": "hotel/seed/eventos/IMG_7332.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Sala de convenciones",
    "altEn": "Convention hall",
    "sortOrder": 1,
    "source": "IMG_7332.JPG"
  },
  {
    "src": "/hotel-photos/eventos/IMG_7333.webp",
    "storagePath": "hotel/seed/eventos/IMG_7333.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Sala de convenciones con ventanales",
    "altEn": "Convention hall with large windows",
    "sortOrder": 2,
    "source": "IMG_7333.JPG"
  },
  {
    "src": "/hotel-photos/eventos/IMG_7334.webp",
    "storagePath": "hotel/seed/eventos/IMG_7334.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Ventanales de la sala de convenciones",
    "altEn": "Windows of the convention hall",
    "sortOrder": 3,
    "source": "IMG_7334.JPG"
  },
  {
    "src": "/hotel-photos/eventos/IMG_7336.webp",
    "storagePath": "hotel/seed/eventos/IMG_7336.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Acceso a la sala de convenciones",
    "altEn": "Convention hall entrance",
    "sortOrder": 4,
    "source": "IMG_7336.JPG"
  },
  {
    "src": "/hotel-photos/eventos/IMG_7337.webp",
    "storagePath": "hotel/seed/eventos/IMG_7337.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Interior de la sala de convenciones",
    "altEn": "Inside the convention hall",
    "sortOrder": 5,
    "source": "IMG_7337.JPG"
  },
  {
    "src": "/hotel-photos/eventos/IMG_7340.webp",
    "storagePath": "hotel/seed/eventos/IMG_7340.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Vistas de la sala de convenciones",
    "altEn": "Views from the convention hall",
    "sortOrder": 6,
    "source": "IMG_7340.JPG"
  },
  {
    "src": "/hotel-photos/eventos/IMG_7341.webp",
    "storagePath": "hotel/seed/eventos/IMG_7341.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Sala de convenciones · ambiente",
    "altEn": "Convention hall · space",
    "sortOrder": 7,
    "source": "IMG_7341.JPG"
  },
  {
    "src": "/hotel-photos/eventos/IMG_7342.webp",
    "storagePath": "hotel/seed/eventos/IMG_7342.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Sala de convenciones · detalle",
    "altEn": "Convention hall · detail",
    "sortOrder": 8,
    "source": "IMG_7342.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7101.webp",
    "storagePath": "hotel/seed/terraza/IMG_7101.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza con mesas y sombrillas",
    "altEn": "Rooftop with tables and umbrellas",
    "sortOrder": 1,
    "source": "IMG_7101.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7103.webp",
    "storagePath": "hotel/seed/terraza/IMG_7103.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza de Chikan Hoteles",
    "altEn": "Chikan Hoteles rooftop",
    "sortOrder": 2,
    "source": "IMG_7103.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7350.webp",
    "storagePath": "hotel/seed/terraza/IMG_7350.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Zona de estar en la terraza",
    "altEn": "Rooftop lounge area",
    "sortOrder": 3,
    "source": "IMG_7350.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7352.webp",
    "storagePath": "hotel/seed/terraza/IMG_7352.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Solárium de la terraza",
    "altEn": "Rooftop sun deck",
    "sortOrder": 4,
    "source": "IMG_7352.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7353.webp",
    "storagePath": "hotel/seed/terraza/IMG_7353.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Solárium con vista a la ciudad",
    "altEn": "Sun deck with city views",
    "sortOrder": 5,
    "source": "IMG_7353.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7361.webp",
    "storagePath": "hotel/seed/terraza/IMG_7361.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Zona de lounge en la terraza",
    "altEn": "Rooftop lounge",
    "sortOrder": 6,
    "source": "IMG_7361.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7365.webp",
    "storagePath": "hotel/seed/terraza/IMG_7365.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Piscina en la terraza",
    "altEn": "Rooftop pool",
    "sortOrder": 7,
    "source": "IMG_7365.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7368.webp",
    "storagePath": "hotel/seed/terraza/IMG_7368.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Comedor al aire libre",
    "altEn": "Outdoor dining area",
    "sortOrder": 8,
    "source": "IMG_7368.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7373.webp",
    "storagePath": "hotel/seed/terraza/IMG_7373.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Lounge y piscina",
    "altEn": "Lounge and pool",
    "sortOrder": 9,
    "source": "IMG_7373.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7375.webp",
    "storagePath": "hotel/seed/terraza/IMG_7375.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Vista de Arequipa desde la terraza",
    "altEn": "Arequipa views from the rooftop",
    "sortOrder": 10,
    "source": "IMG_7375.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7378.webp",
    "storagePath": "hotel/seed/terraza/IMG_7378.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Piscina de la terraza",
    "altEn": "Rooftop pool",
    "sortOrder": 11,
    "source": "IMG_7378.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7380.webp",
    "storagePath": "hotel/seed/terraza/IMG_7380.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza y piscina",
    "altEn": "Rooftop and pool",
    "sortOrder": 12,
    "source": "IMG_7380.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7389.webp",
    "storagePath": "hotel/seed/terraza/IMG_7389.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Panorámica de Arequipa",
    "altEn": "Arequipa panorama",
    "sortOrder": 13,
    "source": "IMG_7389.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7392.webp",
    "storagePath": "hotel/seed/terraza/IMG_7392.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Vista panorámica desde la terraza",
    "altEn": "Panoramic view from the rooftop",
    "sortOrder": 14,
    "source": "IMG_7392.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7397.webp",
    "storagePath": "hotel/seed/terraza/IMG_7397.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza de Chikan Hoteles",
    "altEn": "Chikan Hoteles rooftop",
    "sortOrder": 15,
    "source": "IMG_7397.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7411.webp",
    "storagePath": "hotel/seed/terraza/IMG_7411.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Piscina y terraza",
    "altEn": "Pool and rooftop",
    "sortOrder": 16,
    "source": "IMG_7411.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7416.webp",
    "storagePath": "hotel/seed/terraza/IMG_7416.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Lounge de la terraza",
    "altEn": "Rooftop lounge",
    "sortOrder": 17,
    "source": "IMG_7416.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7420.webp",
    "storagePath": "hotel/seed/terraza/IMG_7420.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Solárium",
    "altEn": "Sun deck",
    "sortOrder": 18,
    "source": "IMG_7420.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7427.webp",
    "storagePath": "hotel/seed/terraza/IMG_7427.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza y zona de descanso",
    "altEn": "Rooftop and relaxation area",
    "sortOrder": 19,
    "source": "IMG_7427.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7431.webp",
    "storagePath": "hotel/seed/terraza/IMG_7431.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Solárium con tumbonas",
    "altEn": "Sun deck with loungers",
    "sortOrder": 20,
    "source": "IMG_7431.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7438.webp",
    "storagePath": "hotel/seed/terraza/IMG_7438.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza con flores",
    "altEn": "Rooftop with flowers",
    "sortOrder": 21,
    "source": "IMG_7438.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7444.webp",
    "storagePath": "hotel/seed/terraza/IMG_7444.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Piscina y vista de la ciudad",
    "altEn": "Pool and city view",
    "sortOrder": 22,
    "source": "IMG_7444.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7461.webp",
    "storagePath": "hotel/seed/terraza/IMG_7461.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Vista aérea de la terraza",
    "altEn": "Aerial view of the rooftop",
    "sortOrder": 23,
    "source": "IMG_7461.JPG"
  },
  {
    "src": "/hotel-photos/terraza/IMG_7464.webp",
    "storagePath": "hotel/seed/terraza/IMG_7464.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza, piscina y Arequipa",
    "altEn": "Rooftop, pool and Arequipa",
    "sortOrder": 24,
    "source": "IMG_7464.JPG"
  }
];
