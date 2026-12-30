import { createFileRoute } from '@tanstack/react-router';
import { Legal } from '@/components/hotel/legal';
import { pageHead, language, tr } from '@/lib/hotel';
import { hotelQuery } from '@/lib/hotel.query';
import { RouteProblem, MissingPage } from '@/components/hotel/ui';
export const Route=createFileRoute('/$lang/terminos')({ loader:({context})=>context.queryClient.ensureQueryData(hotelQuery()),errorComponent:RouteProblem,notFoundComponent:MissingPage,head:({params})=>pageHead(tr(language(params.lang),'Términos y condiciones','Terms and conditions'),'Chikan Hoteles — Términos y condiciones / Terms and conditions.'),component:Page });
function Page(){const {lang}=Route.useParams();return <Legal locale={language(lang)} kind="terminos"/>;}
