import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import './pages.css';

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
  if (!project) return <main className="inner-page page-intro"><span className="page-kicker">404 / PROJECT NOT FOUND</span><h1>Lost in the <em>details.</em></h1><p>This project could not be found.</p><Link className="page-button" to="/projects">All projects ↗</Link></main>;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <main className="inner-page detail-page" id="main-content">
    <Link className="back-link" to="/projects">← ALL PROJECTS</Link>
    <div className="detail-heading"><div><span className="page-kicker">{project.category.toUpperCase()} / {project.year}</span><h1>{project.title}<span>.</span></h1></div><p>{project.tagline}</p></div>
    <div className="detail-cover"><img src={project.cover} alt={`${project.title} project visual`} /></div>
    {project.featured && <p className="visual-note">Representative portfolio image · Project screenshots coming soon</p>}
    <div className="detail-meta"><div><span>ROLE</span><strong>{project.role}</strong></div><div><span>YEAR</span><strong>{project.year}</strong></div><div><span>STACK</span><strong>{project.stack.join(' / ')}</strong></div></div>
    <div className="detail-content"><div className="detail-label">THE PROJECT <span>↘</span></div><div>{project.sections.map((section) => <section className="detail-section" key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}<div className="detail-links">{project.links.map((link) => <a className="page-button" href={link.url} key={link.label} target={link.url.startsWith('http') ? '_blank' : undefined} rel={link.url.startsWith('http') ? 'noreferrer' : undefined}>{link.label} ↗</a>)}</div></div></div>
    {project.gallery.length > 0 && <section className="detail-gallery"><span className="page-kicker">A CLOSER LOOK</span><h2>In the details.</h2><div className="gallery-grid">{project.gallery.map((src, index) => <button key={src} onClick={() => setImage(src)} aria-label={`Enlarge ${project.title} image ${index + 1}`}><img src={src} alt={`${project.title} view ${index + 1}`} loading="lazy" /></button>)}</div></section>}
    <Link className="next-project" to={`/projects/${next.slug}`}><span>NEXT PROJECT</span><strong>{next.title} <span>↗</span></strong></Link>
    {image && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${project.title} image`} onClick={() => setImage(null)}><button ref={closeRef} type="button" onClick={() => setImage(null)} aria-label="Close image">✕</button><img src={image} alt={`${project.title} enlarged view`} onClick={(event) => event.stopPropagation()} /></div>}
  </main>;
}
