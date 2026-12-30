import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/components/hotel/home';
import { pageHead } from '@/lib/hotel';
export const Route = createFileRoute('/')({ head: () => ({...pageHead('Arequipa, a tu ritmo','Una casona, momentos que se quedan y una ciudad por descubrir. Bienvenido a Chikan Hoteles, Arequipa.'),scripts:[{type:'application/ld+json',children:JSON.stringify({'@context':'https://schema.org','@type':'Hotel',name:'Chikan Hoteles',telephone:'+51958344910',address:{'@type':'PostalAddress',streetAddress:'C. la Merced 514',addressLocality:'Arequipa',postalCode:'04001',addressCountry:'PE'},geo:{'@type':'GeoCoordinates',latitude:-16.404678,longitude:-71.539592},hasMap:'https://www.google.com/maps/search/?api=1&query=Chikan+Hoteles%2C+C.+la+Merced+514%2C+Arequipa+04001%2C+Per%C3%BA'})}]}), component: Index });
function Index() { return <Home locale="es"/>; }
