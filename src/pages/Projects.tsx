import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

const filters = ['All', 'BIM', 'Web', 'Mobile', 'Hardware', '3D'] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category === filter);
  return <main className="mx-auto max-w-[1440px] px-[6vw] pt-32 pb-20 text-[#f5f4ed] md:pt-40 md:pb-28" id="main-content">
    <div className="mb-14 max-w-[1050px] md:mb-20 [&_h1]:my-7 [&_h1]:text-[clamp(3.5rem,9vw,9rem)] [&_h1]:leading-[.96] [&_h1]:tracking-[-.07em] [&_em]:not-italic [&_em]:text-yellow-400 [&>p]:max-w-[570px] [&>p]:text-lg [&>p]:leading-relaxed [&>p]:text-stone-400"><span className="font-mono text-[11px] font-medium uppercase tracking-[.14em] text-yellow-400">01 / SELECTED WORK</span><h1>Ideas made <em>tangible.</em></h1><p>A collection of tools, experiments, and digital spaces built to make complex things feel simple.</p></div>
    <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter projects">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} className={filter === item ? 'rounded-full border border-yellow-400 bg-yellow-400 px-5 py-3 text-stone-950' : 'rounded-full border border-white/15 bg-white/5 px-5 py-3 text-stone-300 hover:border-yellow-400 hover:text-yellow-400'} onClick={() => setFilter(item)}>{item}</button>)}</div>
    <div className="grid grid-cols-1 gap-x-6 gap-y-11 md:grid-cols-2">{visible.map((project, index) => <Link className="group min-w-0 text-inherit no-underline [&>h2]:mt-3 [&>h2]:mb-2 [&>h2]:text-3xl [&>h2]:tracking-tight [&>p]:leading-relaxed [&>p]:text-stone-400" to={`/projects/${project.slug}`} key={project.slug}>
      <div className="relative aspect-[1.5] overflow-hidden rounded-[18px] bg-stone-800 [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"><img src={project.cover} alt="" loading="lazy" />{project.featured && <span className="absolute bottom-3 left-3 rounded bg-black/80 px-2 py-1 text-[10px] text-white">Representative image</span>}<span className="absolute top-[18px] right-[18px] grid h-11 w-11 place-items-center rounded-full bg-black/70 text-xl text-white" aria-hidden="true">↗</span></div>
      <div className="mt-6 flex justify-between font-mono text-[10px] uppercase tracking-widest text-stone-400"><span>{project.category} / {project.year}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
      <h2>{project.title}</h2><p>{project.tagline}</p><div className="mt-4 flex flex-wrap gap-2 [&>span]:rounded-full [&>span]:border [&>span]:border-white/15 [&>span]:px-3 [&>span]:py-1.5 [&>span]:text-xs [&>span]:text-stone-300">{project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
    </Link>)}</div>
    {visible.length === 0 && <p>No projects in this category yet.</p>}
  </main>;
}
