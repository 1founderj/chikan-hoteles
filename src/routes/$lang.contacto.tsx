import { createFileRoute } from '@tanstack/react-router';
import { Contact } from '@/components/hotel/experiences';
import { pageHead, language, tr } from '@/lib/hotel';
import { hotelQuery } from '@/lib/hotel.query';
import { RouteProblem, MissingPage } from '@/components/hotel/ui';
export const Route=createFileRoute('/$lang/contacto')({  loader:({context})=>context.queryClient.ensureQueryData(hotelQuery()),errorComponent:RouteProblem,notFoundComponent:MissingPage,head:({params})=>pageHead(tr(language(params.lang),'Ubicación y contacto','Location & contact'),tr(language(params.lang),'Chikan Hoteles, Arequipa. Ubicación y contacto: conoce nuestras opciones y consulta con el hotel.','Chikan Hoteles, Arequipa. Location & contact: discover our options and contact the hotel.')),component:Page });
function Page(){const {lang}=Route.useParams(); return <Contact locale={language(lang)}/>;}
