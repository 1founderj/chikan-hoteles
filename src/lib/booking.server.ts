import { publicClient } from './hotel.server';
import { stayNights,priceWithTax,isWhatsAppOnlyRoom } from './hotel';
export async function quoteStay(id:string,arrival:string,departure:string,guests:number,country:string,isWeb:boolean){
 const nights=stayNights(arrival,departure);const db=publicClient();
 const {data:room,error}=await db.from('room_types').select('*').eq('id',id).single();if(error||!room)throw new Error('Habitación no disponible.');
 if(isWhatsAppOnlyRoom(room.slug))throw new Error('La Habitación Familiar se consulta y confirma por WhatsApp porque contamos con pocas unidades familiares.');
 if(room.max_guests<guests)throw new Error('La habitación no admite esa cantidad de huéspedes.');
 const {data:settings,error:settingsError}=await db.from('hotel_settings').select('bookings_enabled,tax_exemption_enabled,tax_rate,cancellation_es,terms_es').eq('id','hotel').single();if(settingsError||!settings)throw new Error('Configuración no disponible.');
 if(isWeb&&(!settings.bookings_enabled||!settings.terms_es||!settings.cancellation_es))throw new Error('Las reservas en línea todavía no están habilitadas.');
 const {data:rates,error:ratesError}=await db.from('room_rates').select('*').eq('room_type_id',id).lte('start_date',departure).gte('end_date',arrival).order('created_at',{ascending:false});if(ratesError)throw ratesError;
 let pen=0,usd:number|null=0,min=room.min_nights;const nightly:{date:string;pen:number;usd:number|null}[]=[];
 for(let i=0;i<nights;i++){const date=new Date(Date.parse(`${arrival}T00:00:00Z`)+86400000*i).toISOString().slice(0,10);const rate=rates.find(r=>r.start_date<=date&&r.end_date>=date);const p=rate?.price_pen_cents??room.base_price_pen_cents;const u=rate?.price_usd_cents??room.base_price_usd_cents;if(p===null)throw new Error('Confirma las tarifas antes de registrar una reserva.');pen+=p;usd=usd!==null&&u!==null?usd+u:null;min=Math.max(min,rate?.min_nights??1);nightly.push({date,pen:p,usd:u});}
 if(nights<min)throw new Error(`La estadía mínima es de ${min} noches.`);
 const exempt=country!=='PE'&&settings.tax_exemption_enabled;return {pen:priceWithTax(pen,settings.tax_rate,exempt),usd:usd===null?null:priceWithTax(usd,settings.tax_rate,exempt),nightly,exempt};
}
export async function tokenHash(token:string){const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');}
