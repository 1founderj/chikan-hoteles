import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Camera, ArrowRight } from 'lucide-react';
import { tr, type Locale } from '@/lib/hotel';
export function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow"><span />{children}</p>; }
export function PhotoSpace({ locale, area, className = '' }: { locale: Locale; area: string; className?: string }) { return <div className={`photo-space ${className}`}><div className="photo-arch" aria-hidden="true"><i /><i /><i /></div><div className="photo-caption"><Camera size={15}/><span>{tr(locale, `Fotografía de ${area} · por confirmar`, `Photo of ${area} · to be confirmed`)}</span></div></div>; }
export function CoverPhoto({ locale, area, photo, className = '' }: { locale: Locale; area: string; photo: { url: string; alt_es: string; alt_en: string } | null | undefined; className?: string }) { if (!photo?.url) return <PhotoSpace locale={locale} area={area} className={className} />; return <img src={photo.url} alt={tr(locale, photo.alt_es, photo.alt_en)} className={`cover-photo ${className}`} loading="lazy" />; }
export function SectionTitle({ locale, eyebrow, title, text }: { locale: Locale; eyebrow: string; title: string; text?: string }) { return <div className="section-title"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1>{text && <p>{text}</p>}</div>; }
export function RouteProblem() { return <div className="page-container narrow empty-state"><h1>No pudimos cargar esta página</h1><p>Inténtalo de nuevo o contacta al hotel por WhatsApp.</p><Link to="/" className="button-primary">Volver al inicio <ArrowRight size={16}/></Link></div>; }
export function MissingPage() { return <div className="page-container narrow empty-state"><h1>Página no encontrada</h1><Link to="/" className="button-primary">Volver al inicio</Link></div>; }
export function ArrowLabel({ children }: { children: React.ReactNode }) { return <span className="arrow-label">{children}<ArrowUpRight size={19}/></span>; }
