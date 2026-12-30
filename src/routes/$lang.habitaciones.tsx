import { createFileRoute } from '@tanstack/react-router';
import { Rooms } from '@/components/hotel/rooms';
import { pageHead, language, tr } from '@/lib/hotel';
import { hotelQuery } from '@/lib/hotel.query';
import { RouteProblem, MissingPage } from '@/components/hotel/ui';
export const Route=createFileRoute('/$lang/habitaciones')({  loader:({context})=>context.queryClient.ensureQueryData(hotelQuery()),errorComponent:RouteProblem,notFoundComponent:MissingPage,head:({params})=>pageHead(tr(language(params.lang),'Tu lugar en Arequipa','Your place in Arequipa'),tr(language(params.lang),'Chikan Hoteles, Arequipa. Tu lugar en Arequipa: conoce nuestras opciones y consulta con el hotel.','Chikan Hoteles, Arequipa. Your place in Arequipa: discover our options and contact the hotel.')),component:Page });
function Page(){const {lang}=Route.useParams(); return <Rooms locale={language(lang)}/>;}
