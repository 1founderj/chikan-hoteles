import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/components/hotel/home';
import { pageHead } from '@/lib/hotel';
export const Route = createFileRoute('/')({ head: () => ({...pageHead('Arequipa, a tu ritmo','Una casona, momentos que se quedan y una ciudad por descubrir. Bienvenido a Chikan Hoteles, Arequipa.'),scripts:[{type:'application/ld+json',children:JSON.stringify({'@context':'https://schema.org','@type':'Hotel',name:'Chikan Hoteles',telephone:'+51958344910',address:{'@type':'PostalAddress',addressLocality:'Arequipa',addressCountry:'PE'}})}]}), component: Index });
function Index() { return <Home locale="es"/>; }
