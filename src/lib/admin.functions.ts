import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
export const getStaffAccess=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {error:claimError}=await context.supabase.rpc('claim_staff_invite');if(claimError)console.error('Invite claim failed',claimError);
 const {data,error}=await context.supabase.from('user_roles').select('role').eq('user_id',context.userId);if(error)throw error;
 return {roles:data.map(r=>r.role),userId:context.userId};
});
export const manualBooking=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({room_type_id:z.uuid(),arrival:z.string(),departure:z.string(),guests:z.number().int().min(1).max(20),first_name:z.string().trim().min(1).max(100),last_name:z.string().trim().min(1).max(100),email:z.string().max(254),phone:z.string().max(40),country:z.string().regex(/^[A-Z]{2}$/),source:z.enum(['phone','desk']),notes:z.string().max(4000)})).handler(async({data,context})=>{
 const {data:staff,error:roleError}=await context.supabase.rpc('is_staff');if(roleError||!staff)throw new Error('No autorizado');
 const {quoteStay}=await import('./booking.server');
 const quote=await quoteStay(data.room_type_id,data.arrival,data.departure,data.guests,data.country,false);
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data:result,error}=await supabaseAdmin.rpc('create_booking',{p_source:data.source,p_room_type_id:data.room_type_id,p_check_in:data.arrival,p_check_out:data.departure,p_guests:data.guests,p_units:1,p_first_name:data.first_name,p_last_name:data.last_name,p_email:data.email,p_phone:data.phone,p_country:data.country,p_locale:'es',p_subtotal_pen:quote.pen.subtotal,p_tax_pen:quote.pen.tax,p_total_pen:quote.pen.total,p_subtotal_usd:quote.usd?.subtotal??0,p_tax_usd:quote.usd?.tax??0,p_total_usd:quote.usd?.total??0,p_nightly:quote.nightly,p_tax_exempt:quote.exempt,p_tax_notice_accepted:false,p_token_hash:'',p_hold_minutes:15,p_actor:context.userId,p_notes:data.notes});
 if(error){console.error('Manual booking failed',error);return {ok:false,code:'',message:error.message.includes('NO_AVAILABILITY')?'No hay cupo para esas fechas.':'No se pudo registrar la reserva.'};}
 return {ok:true,code:result?.[0]?.code??'',message:''};
});
export const exportBookings=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator(z.object({after:z.string().optional()})).handler(async({context,data})=>{
 const {data:staff,error:roleError}=await context.supabase.rpc('is_staff');if(roleError||!staff)throw new Error('No autorizado');
 let q=context.supabase.from('bookings').select('id,code,first_name,last_name,email,phone,country,check_in,check_out,guests,status,source,total_pen_cents,total_usd_cents,paid_cents,created_at').order('id').limit(500);
 if(data.after)q=q.gt('id',data.after);
 const {data:rows,error}=await q;if(error)throw error;return rows;
});
