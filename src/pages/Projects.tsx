import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import './pages.css';

const filters = ['All', 'BIM', 'Web', 'Mobile', 'Hardware', '3D'] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category === filter);
  return <main className="inner-page" id="main-content">
    <div className="page-intro"><span className="page-kicker">01 / SELECTED WORK</span><h1>Ideas made <em>tangible.</em></h1><p>A collection of tools, experiments, and digital spaces built to make complex things feel simple.</p></div>
    <div className="filter-bar" aria-label="Filter projects">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)}>{item}</button>)}</div>
    <div className="work-grid">{visible.map((project, index) => <Link className="work-card" to={`/projects/${project.slug}`} key={project.slug}>
      <div className="work-image"><img src={project.cover} alt="" loading="lazy" /><span className="work-arrow" aria-hidden="true">↗</span></div>
      <div className="work-card-meta"><span>{project.category} / {project.year}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
      <h2>{project.title}</h2><p>{project.tagline}</p><div className="work-tags">{project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
    </Link>)}</div>
    {visible.length === 0 && <p>No projects in this category yet.</p>}
  </main>;
}
