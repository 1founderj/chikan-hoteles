import { createFileRoute } from '@tanstack/react-router';
import { Gallery } from '@/components/hotel/gallery';
import { pageHead, language, tr, gallerySchema } from '@/lib/hotel';
import { hotelQuery } from '@/lib/hotel.query';
import { RouteProblem, MissingPage } from '@/components/hotel/ui';
export const Route=createFileRoute('/$lang/galeria')({ validateSearch: gallerySchema, loader:({context})=>context.queryClient.ensureQueryData(hotelQuery()),errorComponent:RouteProblem,notFoundComponent:MissingPage,head:({params})=>pageHead(tr(language(params.lang),'Galería','Gallery'),tr(language(params.lang),'Chikan Hoteles, Arequipa. Galería: conoce nuestras opciones y consulta con el hotel.','Chikan Hoteles, Arequipa. Gallery: discover our options and contact the hotel.')),component:Page });
function Page(){const {lang}=Route.useParams();const search=Route.useSearch(); return <Gallery locale={language(lang)} area={search.area}/>;}
