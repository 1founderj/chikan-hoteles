import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { Admin } from '@/components/hotel/admin';
import { pageHead } from '@/lib/hotel';
export const Route=createFileRoute('/_authenticated/admin')({validateSearch:z.object({tab:z.string().default('calendar').catch('calendar'),status:z.string().default('').catch(''),q:z.string().default('').catch(''),month:z.string().default('').catch('')}),head:()=>({...pageHead('Panel del hotel','Administración de Chikan Hoteles.'),meta:[...pageHead('Panel del hotel','Administración de Chikan Hoteles.').meta,{name:'robots',content:'noindex,nofollow'}]}),component:Page});
function Page(){const {tab,status,q,month}=Route.useSearch();return <Admin tab={tab} status={status} query={q} month={month||new Date().toISOString().slice(0,7)}/>;}
