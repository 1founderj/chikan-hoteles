import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/components/hotel/home';
import { pageHead, language, tr } from '@/lib/hotel';
export const Route=createFileRoute('/$lang/')({head:({params})=>pageHead(tr(language(params.lang),'Arequipa, a tu ritmo','Arequipa, at your pace'),tr(language(params.lang),'Descubre Chikan Hoteles: habitaciones, terraza y eventos en Arequipa.','Discover Chikan Hoteles: rooms, rooftop and events in Arequipa.')),component:Page});
function Page(){const {lang}=Route.useParams();return <Home locale={language(lang)}/>;}
