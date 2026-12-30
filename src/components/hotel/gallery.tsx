import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { hotelQuery } from '@/lib/hotel.query';
import { type Locale, tr } from '@/lib/hotel';
import { PhotoSpace, SectionTitle } from './ui';
export function Gallery({locale,area}:{locale:Locale;area:string}) {
 const {data:hotel}=useSuspenseQuery(hotelQuery());
 const categories=[['todos','Todos','All'],['casona','La casona','The house'],['habitaciones','Habitaciones','Rooms'],['terraza','Terraza','Rooftop'],['desayuno','Desayuno','Breakfast'],['eventos','Eventos','Events']] as const;
 const selected=categories.some(c=>c[0]===area)?area:'todos';
 const photos=hotel.photos.filter(p=>selected==='todos'||p.area===selected);
 const spaces=categories.filter(c=>c[0]!=='todos'&&(selected==='todos'||c[0]===selected));
 return <div className="page-container"><SectionTitle locale={locale} eyebrow={tr(locale,'UN VISTAZO A CHIKAN','A GLIMPSE OF CHIKAN')} title={tr(locale,'Espacios que cuentan historias.','Spaces that tell stories.')} text={tr(locale,'Una ventana a los lugares que harán parte de tu estancia.','A window into the places that will be part of your stay.')}/><nav className="gallery-tabs" aria-label={tr(locale,'Filtrar fotografías','Filter photos')}>{categories.map(([slug,es,en])=><Link to="/$lang/galeria" params={{lang:locale}} search={{area:slug}} className={selected===slug?'selected':''} key={slug}>{tr(locale,es,en)}</Link>)}</nav>{photos.length?<div className="gallery-grid">{photos.map(photo=><figure key={photo.id}>{photo.url?<img src={photo.url} alt={tr(locale,photo.alt_es,photo.alt_en)} loading="lazy" width={700} height={500} className="gallery-photo"/>:<PhotoSpace locale={locale} area={tr(locale,photo.alt_es,photo.alt_en)||photo.area}/>}<figcaption>{tr(locale,photo.alt_es,photo.alt_en)}</figcaption></figure>)}</div>:<><div className="notice"><span className="notice-dot"/>{tr(locale,'Pronto compartiremos las fotografías originales del hotel. Estos espacios están reservados para ellas.','We’ll soon share the hotel’s original photos. These spaces are reserved for them.')}</div><div className="gallery-grid">{spaces.map(([slug,es,en])=><figure key={slug}><PhotoSpace locale={locale} area={tr(locale,es.toLowerCase(),en.toLowerCase())}/><figcaption>{tr(locale,es,en)}</figcaption></figure>)}</div></>}</div>;
}
