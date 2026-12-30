import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { GuestBooking } from '@/components/hotel/guest-booking';
import { language,pageHead } from '@/lib/hotel';
export const Route=createFileRoute('/$lang/reserva_/$id')({validateSearch:z.object({token:z.string().default('').catch('')}),head:()=>({meta:[...pageHead('Tu reserva','Consulta privada de una reserva de Chikan Hoteles.').meta,{name:'robots',content:'noindex,nofollow'},{name:'referrer',content:'no-referrer'}]}),component:Page});
function Page(){const {lang,id}=Route.useParams();const {token}=Route.useSearch();return <GuestBooking locale={language(lang)} id={id} token={token}/>;}
