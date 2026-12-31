import { z } from 'zod';
export type Locale = 'es' | 'en';
export const language = (value: string): Locale => value === 'en' ? 'en' : 'es';
export const tr = (locale: Locale, es: string, en: string) => locale === 'es' ? es : en;
export const whatsapp = 'https://wa.me/51958344910';
export function whatsappLink(message?: string) { return message ? `${whatsapp}?text=${encodeURIComponent(message)}` : whatsapp; }
// La Habitación Familiar se consulta y confirma por WhatsApp: son pocas unidades familiares.
export const whatsappOnlyRoomSlugs = new Set(['familiar']);
export const isWhatsAppOnlyRoom = (slug: string) => whatsappOnlyRoomSlugs.has(slug);
export const hotelAddress = 'Calle La Merced 514–516, Arequipa, Perú';
export const hotelCoordinates = { lat: -16.404678, lng: -71.539592 };
export const searchSchema = z.object({ arrival: z.string().optional(), departure: z.string().optional(), guests: z.number().default(2).catch(2), room: z.string().optional() });
export const gallerySchema = z.object({ area: z.string().default('todos').catch('todos') });
export const money = (cents: number, currency: string, locale: Locale) => new Intl.NumberFormat(locale === 'es' ? 'es-PE' : 'en-US', { style: 'currency', currency }).format(cents / 100);
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} | Chikan Hoteles` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Chikan Hoteles` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
export function stayNights(arrival: string, departure: string) {
 const parse = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) ? Date.parse(`${v}T00:00:00Z`) : NaN;
 const a = parse(arrival), b = parse(departure); const n = (b-a)/86400000;
 if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isInteger(n) || n < 1 || n > 60 || new Date(a).toISOString().slice(0,10)!==arrival || new Date(b).toISOString().slice(0,10)!==departure) throw new Error('INVALID_DATES');
 return n;
}
// Izipay is the confirmed gateway and processes soles and dollars. Culqi will be added as a second option.
export function paymentDefault(country: string) { return { provider: 'izipay', currency: country === 'PE' ? 'PEN' : 'USD' }; }
export function priceWithTax(gross: number, taxRate: number, exempt: boolean) { const net = Math.round(gross/(1+taxRate)); return { subtotal: net, tax: exempt ? 0 : gross-net, total: exempt ? net : gross }; }
