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
    "src": "/hotel-photos/habitaciones/habitacion-2/doble-1.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/doble-1.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Habitación Doble · dos camas",
    "altEn": "Double Room · two beds",
    "sortOrder": 1,
    "source": "habitacion doble/doble 1.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/doble-2.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/doble-2.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Habitación Doble",
    "altEn": "Double Room",
    "sortOrder": 2,
    "source": "habitacion doble/doble 2.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/doble-3.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/doble-3.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Habitación Doble · dos camas",
    "altEn": "Double Room · two beds",
    "sortOrder": 3,
    "source": "habitacion doble/doble 3.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/bano-1.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/bano-1.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Baño de la Habitación Doble",
    "altEn": "Double Room bathroom",
    "sortOrder": 4,
    "source": "habitacion doble/bano1.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/bano-2.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/bano-2.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Baño de la Habitación Doble",
    "altEn": "Double Room bathroom",
    "sortOrder": 5,
    "source": "habitacion doble/bano2.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-2/bano-3.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-2/bano-3.webp",
    "area": "habitaciones",
    "room": 2,
    "altEs": "Baño de la Habitación Doble",
    "altEn": "Double Room bathroom",
    "sortOrder": 6,
    "source": "habitacion doble/bano3.webp"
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
    "src": "/hotel-photos/habitaciones/habitacion-18/familiar-1.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/familiar-1.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación Familiar · tres camas",
    "altEn": "Family Room · three beds",
    "sortOrder": 1,
    "source": "habitacion familiar/1.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/familiar-2.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/familiar-2.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación Familiar · tres camas",
    "altEn": "Family Room · three beds",
    "sortOrder": 2,
    "source": "habitacion familiar/2.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/familiar-3.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/familiar-3.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación Familiar · tres camas",
    "altEn": "Family Room · three beds",
    "sortOrder": 3,
    "source": "habitacion familiar/3.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/familiar-4.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/familiar-4.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Habitación Familiar · detalle de las camas",
    "altEn": "Family Room bed detail",
    "sortOrder": 4,
    "source": "habitacion familiar/4.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/familiar-5.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/familiar-5.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Baño de la Habitación Familiar",
    "altEn": "Family Room bathroom",
    "sortOrder": 5,
    "source": "habitacion familiar/5.webp"
  },
  {
    "src": "/hotel-photos/habitaciones/habitacion-18/familiar-6.webp",
    "storagePath": "hotel/seed/habitaciones/habitacion-18/familiar-6.webp",
    "area": "habitaciones",
    "room": 5,
    "altEs": "Escritorio y espejo de la Habitación Familiar",
    "altEn": "Family Room desk and mirror",
    "sortOrder": 6,
    "source": "habitacion familiar/6.webp"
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
    "src": "/hotel-photos/eventos/evento-1.webp",
    "storagePath": "hotel/seed/eventos/evento-1.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Sala de convenciones con montaje de boda",
    "altEn": "Convention hall set up for a wedding",
    "sortOrder": 1,
    "source": "sala de convenciones/1.webp"
  },
  {
    "src": "/hotel-photos/eventos/evento-2.webp",
    "storagePath": "hotel/seed/eventos/evento-2.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Cóctel en la sala de convenciones",
    "altEn": "Cocktail reception in the convention hall",
    "sortOrder": 2,
    "source": "sala de convenciones/2.webp"
  },
  {
    "src": "/hotel-photos/eventos/evento-3.webp",
    "storagePath": "hotel/seed/eventos/evento-3.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Sala de convenciones decorada para un baby shower",
    "altEn": "Convention hall decorated for a baby shower",
    "sortOrder": 3,
    "source": "sala de convenciones/3.webp"
  },
  {
    "src": "/hotel-photos/eventos/evento-4.webp",
    "storagePath": "hotel/seed/eventos/evento-4.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Exposición de arte en la sala de convenciones",
    "altEn": "Art exhibition in the convention hall",
    "sortOrder": 4,
    "source": "sala de convenciones/4.webp"
  },
  {
    "src": "/hotel-photos/eventos/evento-5.webp",
    "storagePath": "hotel/seed/eventos/evento-5.webp",
    "area": "eventos",
    "room": null,
    "altEs": "Sala de convenciones con exposición de arte y sillas",
    "altEn": "Convention hall with an art exhibition and seating",
    "sortOrder": 5,
    "source": "sala de convenciones/5.webp"
  },
  {
    "src": "/hotel-photos/terraza/terraza-1.webp",
    "storagePath": "hotel/seed/terraza/terraza-1.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Piscina y terraza de Chikan Hoteles con vista a Arequipa",
    "altEn": "Chikan Hoteles pool and rooftop with Arequipa views",
    "sortOrder": 1,
    "source": "terraza-nuevas/3.webp"
  },
  {
    "src": "/hotel-photos/terraza/terraza-2.webp",
    "storagePath": "hotel/seed/terraza/terraza-2.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza de Chikan Hoteles con carpas, mesas y sillones",
    "altEn": "Chikan Hoteles rooftop with canopies, tables and lounge seating",
    "sortOrder": 2,
    "source": "terraza-nuevas/1.webp"
  },
  {
    "src": "/hotel-photos/terraza/terraza-3.webp",
    "storagePath": "hotel/seed/terraza/terraza-3.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Sillones de la terraza con vista al Misti",
    "altEn": "Rooftop lounge seating with Misti views",
    "sortOrder": 3,
    "source": "terraza-nuevas/2.webp"
  },
  {
    "src": "/hotel-photos/terraza/terraza-4.webp",
    "storagePath": "hotel/seed/terraza/terraza-4.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Mesa y aparador de la terraza",
    "altEn": "Rooftop table and sideboard",
    "sortOrder": 4,
    "source": "terraza-nuevas/4.webp"
  },
  {
    "src": "/hotel-photos/terraza/terraza-5.webp",
    "storagePath": "hotel/seed/terraza/terraza-5.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Sombrilla y vista al Misti desde la terraza",
    "altEn": "Umbrella and Misti view from the rooftop",
    "sortOrder": 5,
    "source": "terraza-nuevas/5.webp"
  },
  {
    "src": "/hotel-photos/terraza/terraza-6.webp",
    "storagePath": "hotel/seed/terraza/terraza-6.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Solárium de la terraza con tumbonas",
    "altEn": "Rooftop sun deck with loungers",
    "sortOrder": 6,
    "source": "terraza-nuevas/6.webp"
  },
  {
    "src": "/hotel-photos/terraza/terraza-7.webp",
    "storagePath": "hotel/seed/terraza/terraza-7.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Zona de sillones y mesa de la terraza",
    "altEn": "Rooftop lounge and table area",
    "sortOrder": 7,
    "source": "terraza-nuevas/7.webp"
  },
  {
    "src": "/hotel-photos/terraza/terraza-8.webp",
    "storagePath": "hotel/seed/terraza/terraza-8.webp",
    "area": "terraza",
    "room": null,
    "altEs": "Terraza, piscina y vista al Misti",
    "altEn": "Rooftop, pool and Misti view",
    "sortOrder": 8,
    "source": "terraza-nuevas/11.webp"
  }
];
