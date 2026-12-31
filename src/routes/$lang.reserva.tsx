import { createFileRoute } from '@tanstack/react-router';
import { Reservation } from '@/components/hotel/reservation';
import { pageHead, language, tr, searchSchema } from '@/lib/hotel';
import { hotelQuery } from '@/lib/hotel.query';
import { RouteProblem, MissingPage } from '@/components/hotel/ui';
export const Route=createFileRoute('/$lang/reserva')({ validateSearch: searchSchema, loader:({context})=>context.queryClient.ensureQueryData(hotelQuery()),errorComponent:RouteProblem,notFoundComponent:MissingPage,head:({params})=>pageHead(tr(language(params.lang),'Reserva tu estancia','Book your stay'),tr(language(params.lang),'Chikan Hoteles, Arequipa. Reserva tu estancia en línea y paga con tarjeta de forma segura.','Chikan Hoteles, Arequipa. Book your stay online and pay securely by card.')),component:Page });
function Page(){const {lang}=Route.useParams();const search=Route.useSearch(); return <Reservation locale={language(lang)} arrival={search.arrival ?? ""} departure={search.departure ?? ""} guests={search.guests} room={search.room ?? ''}/>;}
