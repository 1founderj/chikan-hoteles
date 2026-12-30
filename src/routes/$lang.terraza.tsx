import { createFileRoute } from '@tanstack/react-router';
import { Experience } from '@/components/hotel/experiences';
import { pageHead, language, tr } from '@/lib/hotel';
import { hotelQuery } from '@/lib/hotel.query';
import { RouteProblem, MissingPage } from '@/components/hotel/ui';
export const Route=createFileRoute('/$lang/terraza')({  loader:({context})=>context.queryClient.ensureQueryData(hotelQuery()),errorComponent:RouteProblem,notFoundComponent:MissingPage,head:({params})=>pageHead(tr(language(params.lang),'Terraza / Rooftop','Terrace / Rooftop'),tr(language(params.lang),'Chikan Hoteles, Arequipa. Terraza / Rooftop: conoce nuestras opciones y consulta con el hotel.','Chikan Hoteles, Arequipa. Terrace / Rooftop: discover our options and contact the hotel.')),component:Page });
function Page(){const {lang}=Route.useParams(); return <Experience locale={language(lang)} kind="terrace"/>;}
