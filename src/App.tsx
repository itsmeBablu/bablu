import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Braces, ScanLine, Menu, X } from 'lucide-react';
import { projects } from './data/projects';
import { useLenis } from './hooks/useLenis';
import { useReveal } from './hooks/useReveal';
import { gsap, useGSAP } from './lib/gsap';

const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

const container = 'mx-auto w-[min(100%-2.5rem,1440px)] md:w-[min(100%-5rem,1440px)]';
const label = 'font-mono text-[10px] font-medium uppercase tracking-[0.16em]';
const action = 'inline-flex min-h-13 items-center justify-between gap-10 rounded-full bg-[#facc15] px-6 text-sm font-semibold text-[#111110] transition-colors hover:bg-[#fef08a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#facc15]';

function Home() {
  const scope = useReveal<HTMLElement>();
  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-intro]', { y: 25, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' });
      gsap.to('[data-orbit]', { rotation: 360, duration: 55, repeat: -1, ease: 'none' });
      gsap.to('[data-float]', { y: -12, duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    });
    return () => motion.revert();
  }, { scope });
  const selected = projects.filter((p) => p.slug === 'smartbau' || p.slug === 'dwalkscan');
  return <main ref={scope}>
    <section className={`${container} relative grid min-h-[720px] items-center overflow-hidden lg:min-h-[790px] lg:grid-cols-2`}>
      <div className="relative z-10 py-24 lg:py-28">
        <p data-intro className={`${label} flex items-center gap-3 text-[#d3d2c5]`}><span className="h-2 w-2 rounded-full bg-[#facc15] shadow-[0_0_16px_#facc15]"/> BIM + SOFTWARE BUILDER</p>
        <h1 data-intro className="mt-12 max-w-[780px] font-['Space_Grotesk'] text-[clamp(4.5rem,9vw,9rem)] font-medium leading-[0.9] tracking-[-0.075em]">Ideas made<br/><span className="text-[#facc15]">tangible.</span></h1>
        <p data-intro className="mt-8 max-w-md text-base leading-7 text-[#b8b8aa] md:text-lg">I’m Bablu — building digital tools and experiences at the intersection of software, 3D and the built world.</p>
        <div data-intro className="mt-9 flex flex-wrap gap-3"><Link className={action} to="/projects">Explore my work <ArrowUpRight size={18}/></Link><Link className="inline-flex min-h-13 items-center gap-8 rounded-full border border-white/25 bg-white/5 px-6 text-sm font-medium transition-colors hover:bg-white/10" to="/about">Get to know me <ArrowRight size={17}/></Link></div>
        <div data-intro className={`${label} mt-20 flex flex-wrap items-center gap-6 text-[#898b80]`}><span>LEIMEN, GERMANY <span className="text-[#facc15]">✳</span> WORKING WORLDWIDE</span><a className="flex items-center gap-2 text-[#d8d8ca]" href="#selected">SCROLL TO DISCOVER <ArrowDown size={14}/></a></div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-[-34%] top-[14%] grid h-[420px] w-[420px] place-items-center opacity-30 sm:right-[-5%] sm:h-[500px] sm:w-[500px] lg:relative lg:right-auto lg:top-auto lg:h-[640px] lg:w-full lg:opacity-100">
        <div className="absolute h-[85%] w-[85%] rounded-full bg-[#c4a31b]/10 blur-[80px]"/>
        <div data-orbit className="absolute h-[75%] aspect-square rounded-full border border-[#facc15]/30"><span className="absolute left-[13%] top-[14%] h-2 w-2 rounded-full bg-[#facc15] shadow-[0_0_20px_#facc15]"/></div>
        <div className="absolute h-[61%] aspect-square rounded-full border border-dashed border-[#facc15]/25"/>
        <div className="absolute h-[47%] aspect-square rounded-full border border-[#facc15]/35"/>
        <div data-float className="relative grid h-40 w-40 rotate-45 place-items-center border border-[#facc15]/60 bg-gradient-to-br from-[#facc15]/20 to-[#111110] shadow-[0_0_80px_#facc151e] sm:h-52 sm:w-52"><div className="absolute inset-5 border border-[#facc15]/25"/><div className="absolute inset-11 border border-[#facc15]/25"/><span className="-rotate-45 text-7xl text-[#facc15]">✳</span></div>
        <div className={`${label} absolute bottom-[13%] right-[4%] hidden text-[#a6a69a] lg:block`}>CREATIVE DEVELOPMENT<strong className="mt-3 block font-['Space_Grotesk'] text-xl font-medium tracking-normal text-[#f6f5eb]">IDEAS IN<br/>MOTION ↗</strong></div>
        <span className={`${label} absolute right-[10%] top-[13%] hidden text-[#facc15] lg:block`}>B / 01</span>
      </div>
    </section>
    <div className="overflow-hidden bg-[#facc15] text-[#111110]"><div className={`${container} flex min-h-16 items-center gap-10 whitespace-nowrap ${label}`}><span className="opacity-55">WHAT I DO</span><span className="font-bold">BIM TOOLING <b className="mx-5">✳</b> WEB APPLICATIONS <b className="mx-5">✳</b> SCANNING & 3D <b className="mx-5">✳</b> CREATIVE TECHNOLOGY</span></div></div>
    <section id="selected" className={`${container} py-24 md:py-36`}>
      <div data-reveal className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end"><div><p className={`${label} mb-7 text-[#facc15]`}>01 / SELECTED WORK</p><h2 className="font-['Space_Grotesk'] text-[clamp(4rem,7vw,7rem)] leading-[0.92] tracking-[-0.065em]">Built with<br/><span className="text-[#a6a69a]">purpose.</span></h2></div><div className="max-w-xs"><p className="leading-7 text-[#a6a79d]">From complex building workflows to intuitive digital tools — a few ideas brought to life.</p><Link className={`${label} mt-6 inline-flex items-center gap-8 border-b border-[#facc15] pb-3`} to="/projects">VIEW ALL PROJECTS <ArrowUpRight className="text-[#facc15]" size={16}/></Link></div></div>
      <div className="grid gap-12 md:grid-cols-2 md:gap-5">{selected.map((p, i) => <Link to={`/projects/${p.slug}`} className="group block" key={p.slug} data-reveal><div className="relative aspect-[1.35] overflow-hidden rounded-[20px] border border-white/15 bg-[#27251b]"><img src={p.cover} alt="" loading="lazy" className="h-full w-full object-cover opacity-65 transition duration-700 group-hover:scale-105 group-hover:opacity-80"/><div className="absolute inset-0 bg-gradient-to-t from-[#111110]/85 via-transparent to-[#111110]/40"/><span className={`${label} absolute left-6 top-6 text-white`}>0{i + 1} / FEATURED PROJECT</span><span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/45 bg-black/20 backdrop-blur-md transition-colors group-hover:bg-[#facc15] group-hover:text-[#111110]"><ArrowUpRight size={20}/></span><span className={`${label} absolute bottom-6 left-6 text-[8px] text-white/75`}>REPRESENTATIVE IMAGE · PROJECT SCREENSHOTS COMING SOON</span></div><div className="flex items-center justify-between gap-4 pt-6"><div><p className={`${label} text-[#a6a79d]`}>{p.category} / {i === 0 ? 'WEB APPLICATION' : 'APPLE APPLICATION'}</p><h3 className="mt-2 font-['Space_Grotesk'] text-3xl tracking-tight">{p.title}</h3><p className="mt-2 text-sm text-[#a6a79d]">{p.tagline}</p></div><ArrowUpRight className="shrink-0 text-[#facc15]" size={24}/></div></Link>)}</div>
    </section>
    <section className={`${container} grid gap-8 border-t border-white/15 pt-24 md:grid-cols-2 md:gap-20 md:pt-32`}><div data-reveal><p className={`${label} mb-7 text-[#facc15]`}>02 / THE PERSON BEHIND THE PIXELS</p><h2 className="font-['Space_Grotesk'] text-[clamp(4rem,7vw,7rem)] leading-[0.92] tracking-[-0.065em]">Curiosity is<br/><span className="text-[#a6a69a]">my compass.</span></h2></div><div data-reveal className="md:pt-12"><p className="max-w-lg text-lg leading-8 text-[#b6b7aa]">My work lives where architecture, engineering and software meet. I enjoy taking a complicated idea, finding its essence, and building something people actually want to use.</p><Link className={`${label} mt-7 inline-flex items-center gap-8 border-b border-[#facc15] pb-3`} to="/about">MORE ABOUT ME <ArrowUpRight className="text-[#facc15]" size={16}/></Link></div></section>
    <section aria-label="Areas of expertise" className={`${container} my-20 grid overflow-hidden rounded-[20px] border border-white/15 md:mb-36 md:grid-cols-3`}>{[{n:'01',t:'BIM tooling',d:'Practical tools connecting building data, design and engineering workflows.',icon:Box},{n:'02',t:'Web applications',d:'Thoughtful, responsive applications from interface to infrastructure.',icon:Braces},{n:'03',t:'Scanning & 3D',d:'Connecting the physical world with interactive digital spaces.',icon:ScanLine}].map(({n,t,d,icon:Icon}) => <article key={n} data-reveal className="relative min-h-56 border-b border-white/15 bg-white/[0.03] p-8 last:border-0 md:border-b-0 md:border-r"><span className={`${label} text-[#facc15]`}>{n} / EXPERTISE</span><Icon className="absolute right-8 top-8 text-[#facc15]" size={21}/><h3 className="mt-14 font-['Space_Grotesk'] text-2xl tracking-tight">{t}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-[#a6a79d]">{d}</p></article>)}</section>
  </main>;
}

function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useLenis();
  useEffect(() => { window.scrollTo(0, 0); setOpen(false); }, [location.pathname]);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, []);
  const navClass = ({ isActive }: { isActive: boolean }) => `rounded-full px-4 py-2 text-sm transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-[#b5b5aa] hover:text-white'}`;
  return <>
    <a className="fixed left-4 top-4 z-[100] -translate-y-24 rounded bg-[#facc15] p-3 text-black focus:translate-y-0" href="#main">Skip to content</a>
    <header className={`${container} relative z-50 flex h-24 items-center justify-between gap-6`}><Link to="/" className="font-['Space_Grotesk'] text-xl font-bold tracking-tight" aria-label="Bablu home"><span className="mr-2 text-[#facc15]">✳</span>BABLU<span className="text-[#facc15]">.</span></Link>
      <nav id="main-navigation" aria-label="Main navigation" className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-20 flex-col gap-1 rounded-[20px] border border-white/15 bg-[#191918]/95 p-3 shadow-2xl backdrop-blur-xl md:static md:flex md:flex-row md:rounded-full md:bg-white/[0.04] md:p-1 md:shadow-none`}><NavLink className={navClass} to="/" end>Home</NavLink><NavLink className={navClass} to="/projects">Projects</NavLink><NavLink className={navClass} to="/about">About</NavLink><NavLink className={navClass} to="/contact">Contact</NavLink></nav>
      <Link to="/contact" className={`${label} hidden items-center gap-4 border-b border-[#facc15] pb-2 md:flex`}>LET’S TALK <ArrowUpRight className="text-[#facc15]" size={16}/></Link><button className="grid h-11 w-11 place-items-center rounded-full border border-white/20 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation">{open ? <X/> : <Menu/>}</button>
    </header>
    <div id="main" tabIndex={-1}><Suspense fallback={<div className={`${container} py-32 text-[#b6b7aa]`}>Loading…</div>}><Routes><Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<main className={`${container} py-32`}><p className={`${label} text-[#facc15]`}>404 / LOST IN SPACE</p><h1 className="my-8 font-['Space_Grotesk'] text-6xl">Page not found.</h1><Link className={action} to="/">Back home <ArrowRight size={16}/></Link></main>}/></Routes></Suspense></div>
    <footer className="border-t border-white/15 bg-[#171711]"><div className={container}><div className="flex flex-wrap items-end justify-between gap-6 py-24 md:flex-nowrap md:py-32"><div><p className={`${label} mb-8 text-[#facc15]`}>HAVE AN IDEA? LET'S MAKE IT REAL.</p><h2 className="font-['Space_Grotesk'] text-[clamp(3rem,7vw,7rem)] leading-[0.95] tracking-[-0.065em]">Let’s build<br/><span className="text-[#a6a69a]">something good.</span></h2></div><Link to="/contact" className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#facc15] text-[#111110] transition-transform hover:rotate-45 md:h-24 md:w-24" aria-label="Get in touch"><ArrowUpRight size={38}/></Link></div><div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/15 py-8"><Link className="font-['Space_Grotesk'] text-xl font-bold" to="/"><span className="mr-2 text-[#facc15]">✳</span>BABLU<span className="text-[#facc15]">.</span></Link><p className={`${label} text-[#8e8f83]`}>© {new Date().getFullYear()} BABLU REDDY · MADE WITH CURIOSITY</p><div className={`${label} flex gap-6`}><a href="https://github.com/itsmeBablu" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/babu-reddy-6294b4131/" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div></div></div></footer>
  </>;
}
export default function App() { return <Layout/>; }
