import { createFileRoute, notFound } from '@tanstack/react-router';
import { RoomDetail } from '@/components/hotel/rooms';
import { pageHead, language, tr } from '@/lib/hotel';
import { hotelQuery } from '@/lib/hotel.query';
import { RouteProblem, MissingPage } from '@/components/hotel/ui';
export const Route=createFileRoute('/$lang/habitaciones_/$slug')({loader:async({context,params})=>{const hotel=await context.queryClient.ensureQueryData(hotelQuery());const room=hotel.rooms.find(r=>r.slug===params.slug);if(!room)throw notFound();return room;},errorComponent:RouteProblem,notFoundComponent:MissingPage,head:({params,loaderData})=>pageHead(loaderData?tr(language(params.lang),loaderData.name_es,loaderData.name_en):'Habitación','Descubre tu habitación en Chikan Hoteles, Arequipa.'),component:Page});
function Page(){const {lang,slug}=Route.useParams();return <RoomDetail locale={language(lang)} slug={slug}/>;}
