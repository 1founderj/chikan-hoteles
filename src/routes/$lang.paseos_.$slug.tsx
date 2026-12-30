import { createFileRoute, notFound } from '@tanstack/react-router';
import { TourDetail } from '@/components/hotel/tour-detail';
import { getTour } from '@/lib/tours';
import { pageHead, language, tr } from '@/lib/hotel';
export const Route=createFileRoute('/$lang/paseos_/$slug')({loader:({params})=>{const tour=getTour(params.slug);if(!tour)throw notFound();return tour;},head:({params,loaderData})=>pageHead(loaderData?tr(language(params.lang),loaderData.titleEs,loaderData.titleEn):tr(language(params.lang),'Paseo','Tour'),tr(language(params.lang),'Reserva tu paseo en Chikan Hoteles, Arequipa.','Book your tour at Chikan Hoteles, Arequipa.')),component:Page});
function Page(){const {lang,slug}=Route.useParams();return <TourDetail locale={language(lang)} slug={slug}/>;}
