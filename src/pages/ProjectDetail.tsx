import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const [image, setImage] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!image) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setImage(null); if (event.key === 'Tab') { event.preventDefault(); closeRef.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus(); };
  }, [image]);
  if (!project) return <main className="mx-auto max-w-[1440px] px-[6vw] pt-32 pb-20 text-[#f5f4ed] md:pt-40 md:pb-28 mb-14 max-w-[1050px] md:mb-20 [&_h1]:my-7 [&_h1]:text-[clamp(3.5rem,9vw,9rem)] [&_h1]:leading-[.96] [&_h1]:tracking-[-.07em] [&_em]:not-italic [&_em]:text-yellow-400 [&>p]:max-w-[570px] [&>p]:text-lg [&>p]:leading-relaxed [&>p]:text-stone-400"><span className="font-mono text-[11px] font-medium uppercase tracking-[.14em] text-yellow-400">404 / PROJECT NOT FOUND</span><h1>Lost in the <em>details.</em></h1><p>This project could not be found.</p><Link className="inline-flex items-center justify-center gap-5 rounded-full border border-yellow-400 bg-yellow-400 px-6 py-4 font-bold text-stone-950 no-underline" to="/projects">All projects ↗</Link></main>;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <main className="mx-auto max-w-[1440px] px-[6vw] pt-32 pb-20 text-[#f5f4ed] md:pt-40 md:pb-28" id="main-content">
    <Link className="mb-11 inline-block font-mono text-[11px] tracking-widest text-yellow-400 no-underline" to="/projects">← ALL PROJECTS</Link>
    <div className="mb-10 gap-10 md:flex md:items-end md:justify-between [&_h1]:mt-7 [&_h1]:text-[clamp(4rem,9vw,9rem)] [&_h1]:leading-none [&_h1]:tracking-[-.07em] [&_h1_span]:text-yellow-400 [&>p]:max-w-[350px] [&>p]:text-lg [&>p]:leading-relaxed [&>p]:text-stone-400"><div><span className="font-mono text-[11px] font-medium uppercase tracking-[.14em] text-yellow-400">{project.category.toUpperCase()} / {project.year}</span><h1>{project.title}<span>.</span></h1></div><p>{project.tagline}</p></div>
    <div className="aspect-[1.2] overflow-hidden rounded-[20px] bg-stone-800 md:aspect-[2] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"><img src={project.cover} alt={`${project.title} project visual`} /></div>
    {project.featured && <p className="mt-3 font-mono text-[10px] uppercase tracking-wide text-stone-400">Representative portfolio image · Project screenshots coming soon</p>}
    <div className="grid grid-cols-2 gap-5 border-b border-white/15 py-7 md:grid-cols-[1fr_.6fr_2fr] [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&_span]:font-mono [&_span]:text-[10px] [&_span]:tracking-widest [&_span]:text-stone-400 [&_strong]:text-sm [&_strong]:font-medium"><div><span>ROLE</span><strong>{project.role}</strong></div><div><span>YEAR</span><strong>{project.year}</strong></div><div><span>STACK</span><strong>{project.stack.join(' / ')}</strong></div></div>
    <div className="grid gap-9 py-20 md:grid-cols-[1fr_2fr] md:gap-10 md:py-28"><div className="font-mono text-[10px] tracking-widest text-stone-400 [&_span]:text-yellow-400">THE PROJECT <span>↘</span></div><div>{project.sections.map((section) => <section className="mb-14 max-w-[740px] [&_h2]:mb-5 [&_h2]:text-[clamp(2rem,4vw,3.8rem)] [&_h2]:leading-tight [&_h2]:tracking-tight [&_p]:text-lg [&_p]:leading-relaxed [&_p]:text-stone-400" key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}<div className="mt-8 flex flex-wrap gap-3">{project.links.map((link) => <a className="inline-flex items-center justify-center gap-5 rounded-full border border-yellow-400 bg-yellow-400 px-6 py-4 font-bold text-stone-950 no-underline" href={link.url} key={link.label} target={link.url.startsWith('http') ? '_blank' : undefined} rel={link.url.startsWith('http') ? 'noreferrer' : undefined}>{link.label} ↗</a>)}</div></div></div>
    {project.gallery.length > 0 && <section className="py-10 pb-24 [&_h2]:mt-5 [&_h2]:mb-5 [&_h2]:text-4xl [&_h2]:tracking-tight"><span className="font-mono text-[11px] font-medium uppercase tracking-[.14em] text-yellow-400">A CLOSER LOOK</span><h2>In the details.</h2><div className="grid grid-cols-1 gap-4 md:grid-cols-2 [&_button]:cursor-zoom-in [&_button]:overflow-hidden [&_button]:rounded-2xl [&_img]:h-60 [&_img]:w-full [&_img]:object-cover">{project.gallery.map((src, index) => <button key={src} onClick={() => setImage(src)} aria-label={`Enlarge ${project.title} image ${index + 1}`}><img src={src} alt={`${project.title} view ${index + 1}`} loading="lazy" /></button>)}</div></section>}
    <Link className="flex flex-col gap-5 border-t border-white/20 py-10 text-inherit no-underline [&>span]:font-mono [&>span]:text-xs [&>span]:tracking-widest [&>span]:text-stone-400 [&_strong]:text-[clamp(2rem,5vw,5rem)] [&_strong]:tracking-tight [&_strong_span]:float-right [&_strong_span]:text-yellow-400" to={`/projects/${next.slug}`}><span>NEXT PROJECT</span><strong>{next.title} <span>↗</span></strong></Link>
    {image && <div className="fixed inset-0 z-[1000] grid place-items-center bg-black/95 p-[6vw] [&_button]:absolute [&_button]:top-6 [&_button]:right-6 [&_button]:h-12 [&_button]:w-12 [&_button]:rounded-full [&_button]:border [&_button]:border-white/30 [&_button]:bg-stone-800 [&_img]:max-h-[85vh] [&_img]:max-w-full [&_img]:object-contain" role="dialog" aria-modal="true" aria-label={`${project.title} image`} onClick={() => setImage(null)}><button ref={closeRef} type="button" onClick={() => setImage(null)} aria-label="Close image">✕</button><img src={image} alt={`${project.title} enlarged view`} onClick={(event) => event.stopPropagation()} /></div>}
  </main>;
}
