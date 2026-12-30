import { createFileRoute, Outlet, notFound } from '@tanstack/react-router';
export const Route=createFileRoute('/$lang')({beforeLoad:({params})=>{if(params.lang!=='es'&&params.lang!=='en') throw notFound();},component:()=> <Outlet/>});
