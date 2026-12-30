// Manifest de las fotos originales del hotel preparadas para importar al panel.
// Generado automaticamente desde 101CANON; las rutas son archivos estaticos de public/.
// Las fotos de las salas seleccionadas se asignan a las 5 habitaciones; el resto queda en galeria.
export type HotelSeedRoom = {
  number: number;
  slug: string;
  nameEs: string;
  nameEn: string;
  descriptionEs: string;
  descriptionEn: string;
  bedsEs: string;
  bedsEn: string;
  maxGuests: number;
  sizeM2: number | null;
  amenitiesEs: string[];
  amenitiesEn: string[];
  basePricePenCents: number;
  basePriceUsdCents: number | null;
  totalUnits: number;
  webUnits: number;
  minNights: number;
  sortOrder: number;
  isPublished: boolean;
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
    "slug": "superior",
    "nameEs": "Habitación Superior",
    "nameEn": "Superior Room",
    "descriptionEs": "Habitación con vistas al patio, baño privado y desayuno incluido. Incluye WiFi, servicio de blancos, secador de pelo, caja fuerte, frigobar, televisión y accesorios de aseo.",
    "descriptionEn": "Room with patio views, private bathroom and breakfast included. Includes WiFi, linens, hair dryer, safe, minibar, TV and toiletries.",
    "bedsEs": "Cama doble",
    "bedsEn": "Double bed",
    "maxGuests": 2,
    "sizeM2": null,
    "amenitiesEs": [
      "WiFi",
      "Desayuno",
      "Servicios generales",
      "Blancos",
      "Baño privado",
      "Vistas al patio",
      "Secador de pelo",
      "Caja fuerte",
      "Frigobar",
      "Televisión",
      "Accesorios de aseo"
    ],
    "amenitiesEn": [
      "WiFi",
      "Breakfast",
      "General services",
      "Linens",
      "Private bathroom",
      "Patio views",
      "Hair dryer",
      "Safe",
      "Minibar",
      "TV",
      "Toiletries"
    ],
    "basePricePenCents": 19700,
    "basePriceUsdCents": null,
    "totalUnits": 1,
    "webUnits": 1,
    "minNights": 1,
    "sortOrder": 1,
    "isPublished": true
  },
  {
    "number": 2,
    "slug": "doble",
    "nameEs": "Habitación Doble",
    "nameEn": "Double Room",
    "descriptionEs": "Habitación con dos camas, vistas, secador de pelo y armario. Incluye WiFi, desayuno, baño privado, servicio de blancos y servicios generales.",
    "descriptionEn": "Room with two beds, views, hair dryer and wardrobe. Includes WiFi, breakfast, private bathroom, linens and general services.",
    "bedsEs": "2 camas",
    "bedsEn": "2 beds",
    "maxGuests": 2,
    "sizeM2": null,
    "amenitiesEs": [
      "WiFi",
      "Desayuno",
      "Servicios generales",
      "Blancos",
      "Baño privado",
      "Vistas",
      "Secador de pelo",
      "Armario"
    ],
    "amenitiesEn": [
      "WiFi",
      "Breakfast",
      "General services",
      "Linens",
      "Private bathroom",
      "Views",
      "Hair dryer",
      "Wardrobe"
    ],
    "basePricePenCents": 14000,
    "basePriceUsdCents": null,
    "totalUnits": 1,
    "webUnits": 1,
    "minNights": 1,
    "sortOrder": 2,
    "isPublished": true
  },
  {
    "number": 3,
    "slug": "estandar",
    "nameEs": "Habitación Estándar",
    "nameEn": "Standard Room",
    "descriptionEs": "Habitación con cama Queen. Incluye WiFi, desayuno, baño privado, servicio de blancos y servicios generales.",
    "descriptionEn": "Room with a Queen bed. Includes WiFi, breakfast, private bathroom, linens and general services.",
    "bedsEs": "Cama Queen",
    "bedsEn": "Queen bed",
    "maxGuests": 2,
    "sizeM2": null,
    "amenitiesEs": [
      "WiFi",
      "Desayuno",
      "Servicios generales",
      "Blancos",
      "Baño privado"
    ],
    "amenitiesEn": [
      "WiFi",
      "Breakfast",
      "General services",
      "Linens",
      "Private bathroom"
    ],
    "basePricePenCents": 13700,
    "basePriceUsdCents": null,
    "totalUnits": 1,
    "webUnits": 1,
    "minNights": 1,
    "sortOrder": 3,
    "isPublished": true
  },
  {
    "number": 4,
    "slug": "individual",
    "nameEs": "Habitación Individual",
    "nameEn": "Single Room",
    "descriptionEs": "Habitación individual con baño privado. Incluye WiFi, desayuno, servicio de blancos y servicios generales.",
    "descriptionEn": "Single room with private bathroom. Includes WiFi, breakfast, linens and general services.",
    "bedsEs": "Cama individual",
    "bedsEn": "Single bed",
    "maxGuests": 1,
    "sizeM2": null,
    "amenitiesEs": [
      "WiFi",
      "Desayuno",
      "Servicios generales",
      "Blancos",
      "Baño privado"
    ],
    "amenitiesEn": [
      "WiFi",
      "Breakfast",
      "General services",
      "Linens",
      "Private bathroom"
    ],
    "basePricePenCents": 11700,
    "basePriceUsdCents": null,
    "totalUnits": 1,
    "webUnits": 1,
    "minNights": 1,
    "sortOrder": 4,
    "isPublished": true
  },
  {
    "number": 5,
    "slug": "familiar",
    "nameEs": "Habitación Familiar",
    "nameEn": "Family Room",
    "descriptionEs": "Habitación familiar con una cama de 2 plazas, dos camas individuales y vistas. Incluye WiFi, desayuno, baño privado, servicio de blancos y servicios generales.",
    "descriptionEn": "Family room with one double bed, two single beds and views. Includes WiFi, breakfast, private bathroom, linens and general services.",
    "bedsEs": "1 cama de 2 plazas + 2 camas individuales",
    "bedsEn": "1 double bed + 2 single beds",
    "maxGuests": 4,
    "sizeM2": null,
    "amenitiesEs": [
      "WiFi",
      "Desayuno",
      "Servicios generales",
      "Blancos",
      "Baño privado",
      "Vistas"
    ],
    "amenitiesEn": [
      "WiFi",
      "Breakfast",
      "General services",
      "Linens",
      "Private bathroom",
      "Views"
    ],
    "basePricePenCents": 20000,
    "basePriceUsdCents": null,
    "totalUnits": 1,
    "webUnits": 1,
    "minNights": 1,
    "sortOrder": 5,
    "isPublished": true
  }
];

export const HOTEL_SEED_PHOTOS: HotelSeedPhoto[] = [
  {
    "src": "/hotel-photos/habitaciones/habitacion-1/IMG_7195.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-1/IMG_7195.webp",
    "area": "habitaciones",
    "room": 1,
    "altEs": "Habitación Superior",
    "altEn": "Superior Room",
    "sortOrder": 1,
    "source": "habitacion/IMG_7195.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-1/IMG_7196.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-1/IMG_7196.webp",
    "area": "habitaciones",
    "room": 1,
    "altEs": "Habitación Superior",
    "altEn": "Superior Room",
    "sortOrder": 2,
    "source": "habitacion/IMG_7196.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-1/IMG_7197.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-1/IMG_7197.webp",
    "area": "habitaciones",
    "room": 1,
    "altEs": "Habitación Superior · sala de estar",
    "altEn": "Superior Room sitting area",
    "sortOrder": 3,
    "source": "habitacion/IMG_7197.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-1/IMG_7199.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-1/IMG_7199.webp",
    "area": "habitaciones",
    "room": 1,
    "altEs": "Habitación Superior · sala de estar",
    "altEn": "Superior Room sitting area",
    "sortOrder": 4,
    "source": "habitacion/IMG_7199.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/IMG_7111.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/IMG_7111.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Habitación Doble",
    "altEn": "Double Room",
    "sortOrder": 1,
    "source": "habitacion -/IMG_7111.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/IMG_7112.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/IMG_7112.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Habitación Doble",
    "altEn": "Double Room",
    "sortOrder": 2,
    "source": "habitacion -/IMG_7112.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/IMG_7116.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/IMG_7116.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Habitación Doble",
    "altEn": "Double Room bathroom",
    "sortOrder": 3,
    "source": "habitacion -/IMG_7116.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-3/IMG_7106.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-3/IMG_7106.webp",
    "area": "habitaciones",
    "room": 3,
    "altEs": "Habitación Estándar",
    "altEn": "Standard Room",
    "sortOrder": 1,
    "source": "habitacion --/IMG_7106.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-3/IMG_7105.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-3/IMG_7105.webp",
    "area": "habitaciones",
    "room": 3,
    "altEs": "Habitación Estándar",
    "altEn": "Standard Room",
    "sortOrder": 2,
    "source": "habitacion --/IMG_7105.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-3/IMG_7107.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-3/IMG_7107.webp",
    "area": "habitaciones",
    "room": 3,
    "altEs": "Habitación Estándar",
    "altEn": "Standard Room",
    "sortOrder": 3,
    "source": "habitacion --/IMG_7107.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-3/IMG_7109.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-3/IMG_7109.webp",
    "area": "habitaciones",
    "room": 3,
    "altEs": "Habitación Estándar",
    "altEn": "Standard Room bathroom",
    "sortOrder": 4,
    "source": "habitacion --/IMG_7109.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-4/IMG_7119.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-4/IMG_7119.webp",
    "area": "habitaciones",
    "room": 4,
    "altEs": "Habitación Individual",
    "altEn": "Single Room",
    "sortOrder": 1,
    "source": "habitacion ---/IMG_7119.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-4/IMG_7121.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-4/IMG_7121.webp",
    "area": "habitaciones",
    "room": 4,
    "altEs": "Habitación Individual",
    "altEn": "Single Room",
    "sortOrder": 2,
    "source": "habitacion ---/IMG_7121.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-4/IMG_7126.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-4/IMG_7126.webp",
    "area": "habitaciones",
    "room": 4,
    "altEs": "Habitación Individual",
    "altEn": "Single Room",
    "sortOrder": 3,
    "source": "habitacion ---/IMG_7126.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-4/IMG_7134.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-4/IMG_7134.webp",
    "area": "habitaciones",
    "room": 4,
    "altEs": "Habitación Individual",
    "altEn": "Single Room bathroom",
    "sortOrder": 4,
    "source": "habitacion ---/IMG_7134.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-5/IMG_7136.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-5/IMG_7136.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion ----/IMG_7136.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-5/IMG_7139.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-5/IMG_7139.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion ----/IMG_7139.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-5/IMG_7141.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-5/IMG_7141.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion ----/IMG_7141.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-5/IMG_7146.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-5/IMG_7146.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion ----/IMG_7146.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-6/IMG_7150.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-6/IMG_7150.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion -----/IMG_7150.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-6/IMG_7151.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-6/IMG_7151.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion -----/IMG_7151.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-6/IMG_7153.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-6/IMG_7153.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion -----/IMG_7153.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-6/IMG_7157.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-6/IMG_7157.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion -----/IMG_7157.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-7/IMG_7161.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-7/IMG_7161.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion ------/IMG_7161.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-7/IMG_7160.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-7/IMG_7160.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion ------/IMG_7160.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-7/IMG_7162.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-7/IMG_7162.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion ------/IMG_7162.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-8/IMG_7164.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-8/IMG_7164.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion -------/IMG_7164.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-8/IMG_7165.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-8/IMG_7165.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion -------/IMG_7165.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-8/IMG_7167.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-8/IMG_7167.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion -------/IMG_7167.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-9/IMG_7172.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-9/IMG_7172.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion ---------/IMG_7172.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-9/IMG_7173.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-9/IMG_7173.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion ---------/IMG_7173.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-9/IMG_7170.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-9/IMG_7170.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion ---------/IMG_7170.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-9/IMG_7175.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-9/IMG_7175.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion ---------/IMG_7175.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-10/IMG_7179.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-10/IMG_7179.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 12/IMG_7179.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-10/IMG_7180.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-10/IMG_7180.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 12/IMG_7180.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-10/IMG_7183.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-10/IMG_7183.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 12/IMG_7183.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-11/IMG_7190.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-11/IMG_7190.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 13/IMG_7190.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-11/IMG_7193.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-11/IMG_7193.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 13/IMG_7193.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-11/IMG_7194.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-11/IMG_7194.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 13/IMG_7194.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-12/IMG_7208.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-12/IMG_7208.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 14/IMG_7208.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-12/IMG_7205.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-12/IMG_7205.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 14/IMG_7205.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-12/IMG_7207.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-12/IMG_7207.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 14/IMG_7207.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-12/IMG_7212.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-12/IMG_7212.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion 14/IMG_7212.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-13/IMG_7232.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-13/IMG_7232.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 15/IMG_7232.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-13/IMG_7234.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-13/IMG_7234.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 15/IMG_7234.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-13/IMG_7235.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-13/IMG_7235.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 15/IMG_7235.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-13/IMG_7238.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-13/IMG_7238.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion 15/IMG_7238.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-14/IMG_7242.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-14/IMG_7242.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 16/IMG_7242.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-14/IMG_7243.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-14/IMG_7243.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 16/IMG_7243.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-14/IMG_7244.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-14/IMG_7244.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 16/IMG_7244.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-14/IMG_7248.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-14/IMG_7248.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion 16/IMG_7248.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-15/IMG_7255.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-15/IMG_7255.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 17/IMG_7255.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-15/IMG_7256.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-15/IMG_7256.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 17/IMG_7256.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-15/IMG_7257.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-15/IMG_7257.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 17/IMG_7257.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-15/IMG_7258.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-15/IMG_7258.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion 17/IMG_7258.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-16/IMG_7261.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-16/IMG_7261.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 18/IMG_7261.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-16/IMG_7263.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-16/IMG_7263.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 18/IMG_7263.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-16/IMG_7268.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-16/IMG_7268.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 18/IMG_7268.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-16/IMG_7270.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-16/IMG_7270.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion 18/IMG_7270.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-17/IMG_7276.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-17/IMG_7276.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 19/IMG_7276.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-17/IMG_7277.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-17/IMG_7277.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 19/IMG_7277.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-17/IMG_7281.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-17/IMG_7281.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 19/IMG_7281.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-17/IMG_7280.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-17/IMG_7280.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion 19/IMG_7280.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/IMG_7284.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/IMG_7284.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación Familiar",
    "altEn": "Family Room",
    "sortOrder": 1,
    "source": "habitacion 20/IMG_7284.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/IMG_7291.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/IMG_7291.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación Familiar",
    "altEn": "Family Room",
    "sortOrder": 2,
    "source": "habitacion 20/IMG_7291.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/IMG_7292.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/IMG_7292.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación Familiar",
    "altEn": "Family Room",
    "sortOrder": 3,
    "source": "habitacion 20/IMG_7292.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/IMG_7289.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/IMG_7289.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación Familiar",
    "altEn": "Family Room bathroom",
    "sortOrder": 4,
    "source": "habitacion 20/IMG_7289.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-19/IMG_7298.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-19/IMG_7298.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 21/IMG_7298.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-19/IMG_7299.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-19/IMG_7299.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 21/IMG_7299.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-19/IMG_7300.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-19/IMG_7300.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 21/IMG_7300.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-19/IMG_7306.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-19/IMG_7306.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion 21/IMG_7306.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-20/IMG_7311.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-20/IMG_7311.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 22/IMG_7311.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-20/IMG_7312.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-20/IMG_7312.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 22/IMG_7312.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-20/IMG_7314.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-20/IMG_7314.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 22/IMG_7314.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-20/IMG_7321.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-20/IMG_7321.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 4,
    "source": "habitacion 22/IMG_7321.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-21/IMG_7325.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-21/IMG_7325.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 1,
    "source": "habitacion 24/IMG_7325.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-21/IMG_7326.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-21/IMG_7326.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 2,
    "source": "habitacion 24/IMG_7326.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-21/IMG_7328.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-21/IMG_7328.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
    "sortOrder": 3,
    "source": "habitacion 24/IMG_7328.JPG"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-21/IMG_7330.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-21/IMG_7330.webp",
    "area": "habitaciones",
    "room": null,
    "altEs": "Habitación de Chikan",
    "altEn": "Room at Chikan",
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
