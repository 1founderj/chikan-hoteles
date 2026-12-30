import { createFileRoute } from '@tanstack/react-router';
import { Tours } from '@/components/hotel/tours';
import { pageHead, language, tr } from '@/lib/hotel';
export const Route=createFileRoute('/$lang/paseos')({head:({params})=>pageHead(tr(language(params.lang),'Paseos','Tours'),tr(language(params.lang),'Chikan Hoteles, Arequipa. Paseos: Ruta del Sillar, Campiña, Salinas Aguada Blanca y Cañón del Colca.','Chikan Hoteles, Arequipa. Tours: Sillar Route, Countryside, Salinas Aguada Blanca and Colca Canyon.')),component:Page});
function Page(){const {lang}=Route.useParams();return <Tours locale={language(lang)}/>;}
