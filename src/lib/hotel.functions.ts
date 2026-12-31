import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { stayNights, priceWithTax, isWhatsAppOnlyRoom } from './hotel';

export const readHotel = createServerFn({ method: 'GET' }).handler(async () => {
 const { publicHotel } = await import('./hotel.server');
 return publicHotel();
});

export const findRooms = createServerFn({ method: 'GET' }).inputValidator(z.object({ arrival: z.string(), departure: z.string(), guests: z.number().int().min(1).max(20), country: z.string().default('PE') })).handler(async ({ data }) => {
 const { publicHotel, publicClient } = await import('./hotel.server');
 try {
  const nights = stayNights(data.arrival, data.departure);
  const { previewMode, previewFindRooms } = await import('./preview-booking.server');
  if (previewMode()) return previewFindRooms({ arrival: data.arrival, departure: data.departure, guests: data.guests, country: data.country });
  const hotel = await publicHotel();
  if (!hotel.settings?.bookings_enabled) return { rooms: [], error: 'NOT_CONFIGURED' };
  const db = publicClient();
  const { data: available, error } = await db.rpc('room_availability', { p_check_in: data.arrival, p_check_out: data.departure });
  if (error) throw error;
  const { data: rates, error: rateError } = await db.from('room_rates').select('*').lte('start_date', data.departure).gte('end_date', data.arrival).order('created_at', { ascending: false });
  if (rateError) throw rateError;
  const result = [];
  for (const room of hotel.rooms) {
   if (isWhatsAppOnlyRoom(room.slug)) continue;
   const free = available?.find(a => a.room_type_id === room.id)?.available_web ?? 0;
   if (free < 1 || room.max_guests < data.guests) continue;
   let pen = 0, usd: number | null = 0, minNights = room.min_nights;
   for (let day = 0; day < nights; day++) {
    const date = new Date(Date.parse(`${data.arrival}T00:00:00Z`) + day * 86400000).toISOString().slice(0,10);
    const rate = rates?.find(r => r.room_type_id === room.id && r.start_date <= date && r.end_date >= date);
    const p = rate?.price_pen_cents ?? room.base_price_pen_cents;
    const u = rate?.price_usd_cents ?? room.base_price_usd_cents;
    if (p === null) { pen = 0; break; }
    pen += p;
    usd = usd !== null && u !== null ? usd + u : null;
    minNights = Math.max(minNights, rate?.min_nights ?? 1);
   }
   if (pen < 1 || nights < minNights) continue;
   const exempt = data.country !== 'PE' && hotel.settings.tax_exemption_enabled;
   result.push({ ...room, free, nights, pen: priceWithTax(pen, hotel.settings.tax_rate, exempt), usd: usd === null ? null : priceWithTax(usd, hotel.settings.tax_rate, exempt), exempt });
  }
  return { rooms: result, error: '' };
 } catch (error) { console.error('Availability failed', error); return { rooms: [], error: 'SEARCH_FAILED' }; }
});

export const submitInquiry = createServerFn({ method: 'POST' }).inputValidator(z.object({ kind: z.enum(['terrace','event']), name: z.string().trim().min(2).max(120), email: z.email().max(254), phone: z.string().trim().max(40), company: z.string().trim().max(120), event_date: z.string().optional(), attendees: z.number().int().min(1).max(10000), message: z.string().trim().min(5).max(4000), locale: z.enum(['es','en']), consent: z.literal(true), trap: z.string().max(120).default('') })).handler(async ({ data }) => {
 const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
 const id = crypto.randomUUID();
 const { error } = await supabaseAdmin.from('inquiries').insert({ id, kind: data.kind, name: data.name, email: data.email, phone: data.phone, company: data.company, event_date: data.event_date || null, attendees: data.attendees, message: data.message, locale: data.locale });
 if (error) { console.error('Inquiry failed', error); return { ok: false, id: '', notified: false }; }
 if (data.trap) return { ok: true, id, notified: false };
 const { sendOwnerEmail } = await import('./email.server');
 const notification = await sendOwnerEmail({ subject: data.kind === 'event' ? 'Chikan: nueva cotización de eventos' : 'Chikan: nueva consulta de terraza', text: `Nombre: ${data.name}\nCorreo: ${data.email}\nTeléfono: ${data.phone}\nFecha: ${data.event_date || 'Por confirmar'}\nPersonas: ${data.attendees}\nEmpresa: ${data.company}\n\n${data.message}\n\nSolicitud: ${id}`, replyTo: data.email, idempotencyKey: `inquiry-${id}` });
 return { ok: true, id, notified: notification.sent };
});

export const holdRoom=createServerFn({method:'POST'}).inputValidator(z.object({room_type_id:z.string().trim().min(1).max(64),arrival:z.string(),departure:z.string(),guests:z.number().int().min(1).max(20),first_name:z.string().trim().min(1).max(100),last_name:z.string().trim().min(1).max(100),email:z.email().max(254),phone:z.string().trim().max(40),country:z.string().regex(/^[A-Z]{2}$/),locale:z.enum(['es','en']),terms:z.literal(true),tax_notice:z.boolean(),expected_pen:z.number().int().positive()})).handler(async({data})=>{
 const {previewMode,previewHold}=await import('./preview-booking.server');
 if(previewMode()) return previewHold(data);
 const {quoteStay}=await import('./booking.server');
 const quote=await quoteStay(data.room_type_id,data.arrival,data.departure,data.guests,data.country,true);
 if(quote.pen.total!==data.expected_pen)throw new Error('La tarifa cambió. Vuelve a buscar disponibilidad.');
 if(quote.exempt&&!data.tax_notice)throw new Error('Acepta el aviso de validación de la exoneración de IGV.');
 const token=crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','');
 const {tokenHash}=await import('./booking.server');const hash=await tokenHash(token);
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data:result,error}=await supabaseAdmin.rpc('create_booking',{p_source:'web',p_room_type_id:data.room_type_id,p_check_in:data.arrival,p_check_out:data.departure,p_guests:data.guests,p_units:1,p_first_name:data.first_name,p_last_name:data.last_name,p_email:data.email,p_phone:data.phone,p_country:data.country,p_locale:data.locale,p_subtotal_pen:quote.pen.subtotal,p_tax_pen:quote.pen.tax,p_total_pen:quote.pen.total,p_subtotal_usd:quote.usd?.subtotal??0,p_tax_usd:quote.usd?.tax??0,p_total_usd:quote.usd?.total??0,p_nightly:quote.nightly,p_tax_exempt:quote.exempt,p_tax_notice_accepted:data.tax_notice,p_token_hash:hash,p_hold_minutes:15,p_actor:'00000000-0000-0000-0000-000000000000',p_notes:''});
 if(error){console.error('Hold failed',error);throw new Error(error.message.includes('NO_AVAILABILITY')?'La última habitación ya no está disponible. Busca otras fechas.':'No se pudo retener la habitación.');}
 const booking=result[0];if(!booking)throw new Error('No se pudo crear la retención.');
 // La retención vence por hold_expires_at; room_availability la ignora al pasar el plazo
 // y expire_stale_holds() limpia el estado (pg_cron o /api/cron/expire-holds).
 return {id:booking.id,code:booking.code,token,expires:booking.hold_expires_at};
});
export const readGuestBooking=createServerFn({method:'POST'}).inputValidator(z.object({id:z.uuid(),token:z.string().regex(/^[a-f0-9]{64}$/)})).handler(async({data})=>{
 const {previewMode,previewRead}=await import('./preview-booking.server');
 if(previewMode()) return previewRead(data.id,data.token);
 const {tokenHash}=await import('./booking.server');const hash=await tokenHash(data.token);
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {data:b,error}=await supabaseAdmin.from('bookings').select('id,code,status,first_name,last_name,check_in,check_out,guests,total_pen_cents,total_usd_cents,hold_expires_at,room_type_id,paid_cents,payment_method').eq('id',data.id).eq('token_hash',hash).maybeSingle();if(error||!b)return null;
 return {...b,status:(b.status==='held'||b.status==='payment_pending')&&b.hold_expires_at&&Date.parse(b.hold_expires_at)<=Date.now()?'expired':b.status,preview:false,demoPayments:process.env['PAYMENT_DEMO']==='1'};
});
export const releaseGuestHold=createServerFn({method:'POST'}).inputValidator(z.object({id:z.uuid(),token:z.string().regex(/^[a-f0-9]{64}$/)})).handler(async({data})=>{
 const {previewMode,previewRelease}=await import('./preview-booking.server');
 if(previewMode()) return previewRelease(data.id,data.token);
 const {tokenHash}=await import('./booking.server');const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {data:status,error}=await supabaseAdmin.rpc('cancel_guest_booking',{p_id:data.id,p_hash:await tokenHash(data.token)});if(error)throw new Error('No se pudo liberar esta reserva. Contacta con recepción.');return {status};
});
export const payGuestBooking=createServerFn({method:'POST'}).inputValidator(z.object({id:z.uuid(),token:z.string().regex(/^[a-f0-9]{64}$/),method:z.enum(['izipay','culqi'])})).handler(async({data})=>{
 const {previewMode,previewPay}=await import('./preview-booking.server');
 if(previewMode()) return previewPay(data.id,data.token,data.method);
 if(process.env['PAYMENT_DEMO']!=='1') throw new Error('El pago en línea con tarjeta todavía no está habilitado. No se realizó ningún cargo y tu habitación sigue retenida.');
 const {tokenHash}=await import('./booking.server');const hash=await tokenHash(data.token);
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data:booking,error}=await supabaseAdmin.from('bookings').select('id,status,hold_expires_at,total_pen_cents,total_usd_cents,paid_cents,payment_method,token_hash').eq('id',data.id).eq('token_hash',hash).maybeSingle();
 if(error||!booking) throw new Error('Este enlace de reserva no es válido.');
 if(booking.status==='confirmed') return {booking:{...booking,preview:false,demoPayments:true},demo:true};
 if((booking.status!=='held'&&booking.status!=='payment_pending')||!booking.hold_expires_at||Date.parse(booking.hold_expires_at)<=Date.now()) throw new Error('La retención de la habitación venció. Vuelve a buscar disponibilidad.');
 if(booking.status==='held'){
  const {error:startError}=await supabaseAdmin.from('bookings').update({status:'payment_pending',status_note:'Pago iniciado en la web'}).eq('id',data.id);
  if(startError) throw new Error('No se pudo iniciar el pago de la reserva.');
 }
 const {data:updated,error:confirmError}=await supabaseAdmin.from('bookings').update({status:'confirmed',paid_cents:booking.total_pen_cents,payment_method:data.method,status_note:'Pago confirmado en modo de prueba',hold_expires_at:null}).eq('id',data.id).select('id,code,status,first_name,last_name,check_in,check_out,guests,total_pen_cents,total_usd_cents,hold_expires_at,room_type_id,paid_cents,payment_method,email,phone').single();
 if(confirmError||!updated) throw new Error('No se pudo confirmar la reserva.');
 try{
  const {data:roomRow}=await supabaseAdmin.from('room_types').select('name_es').eq('id',updated.room_type_id).maybeSingle();
  const {sendOwnerEmail}=await import('./email.server');
  await sendOwnerEmail({subject:`Chikan: nueva reserva confirmada ${updated.code}`,replyTo:updated.email,idempotencyKey:`booking-${updated.id}-confirmed`,text:['Reserva web confirmada (pago en modo de prueba).',`Código: ${updated.code}`,`Habitación: ${roomRow?.name_es ?? updated.room_type_id}`,`Fechas: ${updated.check_in} → ${updated.check_out}`,`Huéspedes: ${updated.guests}`,`Cliente: ${updated.first_name} ${updated.last_name}`,`Correo: ${updated.email}`,`Teléfono: ${updated.phone}`,`Total: S/ ${(updated.total_pen_cents/100).toFixed(2)}`,`Pasarela seleccionada: ${data.method} (sin cargo real)`].join('\n')});
 }catch(error){console.error('Booking notification failed',error);}
 return {booking:{...updated,preview:false,demoPayments:true},demo:true};
});
