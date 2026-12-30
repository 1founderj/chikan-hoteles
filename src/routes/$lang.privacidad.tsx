import { createFileRoute } from '@tanstack/react-router';
import { Legal } from '@/components/hotel/legal';
import { pageHead, language, tr } from '@/lib/hotel';
import { hotelQuery } from '@/lib/hotel.query';
import { RouteProblem, MissingPage } from '@/components/hotel/ui';
export const Route=createFileRoute('/$lang/privacidad')({ loader:({context})=>context.queryClient.ensureQueryData(hotelQuery()),errorComponent:RouteProblem,notFoundComponent:MissingPage,head:({params})=>pageHead(tr(language(params.lang),'Privacidad y protección de datos','Privacy and data protection'),'Chikan Hoteles — Privacidad y protección de datos / Privacy and data protection.'),component:Page });
function Page(){const {lang}=Route.useParams();return <Legal locale={language(lang)} kind="privacidad"/>;}
