import { Link } from 'react-router-dom';
import portrait from '../assets/cme.png';
import './pages.css';

const skills = [
  { title: 'BIM & architecture', items: 'Revit MEP · Dynamo Python · IFC · AutoCAD · German TGA workflows' },
  { title: 'Web & software', items: 'React · Next.js · Redux · JavaScript · TypeScript · Three.js · HTML / CSS · Tailwind · REST · PostgreSQL · Supabase' },
  { title: 'Mobile & 3D', items: 'Swift · AR · Unity · Unreal Engine · Maya · 3ds Max' },
];
const experience = [
  { company: 'IBV', role: 'BIM Engineer', dates: 'June 2019 – Present' },
  { company: 'Infinito VFX', role: 'Frontend Developer', dates: 'June 2018 – December 2019' },
  { company: 'Digital Lync', role: 'UX/UI Frontend Developer', dates: 'June 2016 – June 2018' },
];
export default function About() {
  return <main className="inner-page" id="main-content"><div className="page-intro"><span className="page-kicker">02 / ABOUT ME</span><h1>Builder by <em>nature.</em></h1><p>Curious about how things work. Even more curious about how they could work better.</p></div>
    <div className="about-layout"><div className="about-portrait"><img src={portrait} alt="Bablu" /></div><div className="about-copy"><span className="page-kicker">A LITTLE ABOUT ME</span><h2>From the built world to the digital one.</h2><p>I'm Bablu, a full-stack and app developer working across 3D and BIM, based in Leimen, Germany, with roots in Hyderabad, India. I build at the intersection of architecture, engineering, and software.</p><p>With more than three years of frontend experience and a background in BIM engineering, 3D visualization, game development, and design, I love turning complex workflows into useful, intuitive experiences.</p><div className="detail-links"><Link className="page-button" to="/contact">Let's talk ↗</Link></div></div></div>
    <section className="skills-section"><div className="section-top"><span className="page-kicker">THE TOOLKIT</span><h2>Different disciplines.<br /><em>One curious mind.</em></h2></div><div className="skills-grid">{skills.map((skill, i) => <article key={skill.title}><span>0{i + 1} / EXPERTISE</span><h3>{skill.title}</h3><p>{skill.items}</p></article>)}</div></section>
    <section className="history-section"><div className="section-top"><span className="page-kicker">THE JOURNEY</span><h2>Experience &amp; <em>education.</em></h2></div><div className="history-grid"><div><h3>Experience</h3>{experience.map(item => <article className="history-row" key={item.company}><div><strong>{item.role}</strong><p>{item.company}</p></div><span>{item.dates}</span></article>)}</div><div><h3>Education</h3><article className="history-row"><div><strong>Bachelor of Engineering</strong><p>Hyderabad, India</p></div></article><article className="history-row"><div><strong>Frontend Development Specialization</strong><p>Digital Lync</p></div></article><h3 className="languages-title">Languages</h3><article className="history-row"><div><strong>English</strong><p>Native</p></div><div><strong>German</strong><p>B2</p></div></article></div></div></section>
  </main>;
}
