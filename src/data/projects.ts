import ibv from '../assets/ibv.png';
import revit from '../assets/revit.png';
import scan from '../assets/3dvis.png';
import unreal from '../assets/unreal.png';
import unrealLevel from '../assets/unrealld.png';
import unity from '../assets/unity.png';
import max from '../assets/max.png';
import maya from '../assets/maya.png';
import ar from '../assets/ar.png';

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: 'BIM' | 'Web' | 'Mobile' | 'Hardware' | '3D';
  year: string;
  role: string;
  stack: string[];
  links: { label: string; url: string }[];
  cover: string;
  gallery: string[];
  sections: { title: string; body: string }[];
  accent: 'yellow' | 'blue' | 'neutral';
  featured?: boolean;
};

// Flagship imagery is representative existing portfolio artwork, pending project screenshots.
export const projects: Project[] = [
  {
    slug: 'smartbau', title: 'SmartBau', tagline: 'A new way to think, draw and build in the browser.', category: 'BIM', year: 'Ongoing', role: 'Design & development', featured: true, accent: 'yellow',
    stack: ['Next.js', 'three.js', 'IFC', 'GSAP', 'Tailwind'], cover: ibv, gallery: [],
    links: [{ label: 'Open live app', url: 'https://ibv-viewer.vercel.app/werkzeug' }, { label: 'GitHub', url: 'https://github.com/itsmeBablu/SmartBau' }, { label: 'IFC viewer', url: 'https://github.com/itsmeBablu/ifc-viewer' }],
    sections: [
      { title: 'Overview', body: 'A web-based BIM tool inspired by Revit, bringing architectural and MEP workflows together in one accessible workspace.' },
      { title: 'The idea', body: 'Explore a building from the first sketch to a detailed model. SmartBau combines a rule-based building generator and templates with 2D CAD drawing and 3D modification tools.' },
      { title: 'What I built', body: 'Switch between architectural and MEP disciplines, explore realistic, light, shaded and wireframe visual styles, and collaborate in real time. An AI assistant and AI rendering tools support the design process.' },
    ],
  },
  {
    slug: 'dwalkscan', title: 'dWalkScan', tagline: 'Capture the real world. Bring it into your workflow.', category: 'Mobile', year: 'Ongoing', role: 'Design & development', featured: true, accent: 'blue',
    stack: ['Swift', 'iPhone', 'iPad', 'Mac', 'AR', 'IFC'], cover: scan, gallery: [],
    links: [{ label: 'GitHub', url: 'https://github.com/itsmeBablu/bau-scan' }, { label: 'Request demo', url: '/contact' }],
    sections: [
      { title: 'Overview', body: 'A native Apple app for scanning buildings and technical rooms, designed to connect on-site capture with digital building workflows.' },
      { title: 'Built for the details', body: 'Alongside a house scanner, a dedicated technical-room engine captures the equipment, pipes and ducts involved in German TGA workflows.' },
      { title: 'From scan to model', body: 'Studio mode helps build detailed meshes and MEP shapes after capture. AR pins carry text and voice notes, while IFC export connects the result to Revit.' },
    ],
  },
  {
    slug: 'gear-share', title: 'Gear Share', tagline: 'Share equipment with your community.', category: 'Web', year: 'Project', role: 'Full-stack development', featured: true, accent: 'yellow',
    stack: ['Next.js', 'Supabase', 'Real-time database'], cover: ibv, gallery: [], links: [],
    sections: [{ title: 'Overview', body: 'A peer-to-peer equipment-sharing app built with Next.js and Supabase, backed by a real-time database.' }],
  },
  {
    slug: 'lit-virtual-chat', title: 'Lit — Virtual Chat', tagline: 'A chance connection, one conversation at a time.', category: 'Web', year: 'Project', role: 'Development', featured: true, accent: 'neutral',
    stack: ['Next.js', 'Web APIs'], cover: ar, gallery: [], links: [],
    sections: [{ title: 'Overview', body: 'A random-connect virtual chat experience built with Next.js and web APIs.' }],
  },
  {
    slug: '3d-shirt-customizer', title: '3D Shirt Customizer', tagline: 'Make it yours, in real time.', category: '3D', year: 'Project', role: 'Development', featured: true, accent: 'yellow',
    stack: ['Three.js', 'React Fiber'], cover: maya, gallery: [], links: [],
    sections: [{ title: 'Overview', body: 'An interactive 3D shirt customizer for changing colors and textures in real time.' }],
  },
  {
    slug: 'travel-nemo', title: 'Travel Nemo', tagline: 'A smoother way to plan the journey.', category: 'Web', year: 'Project', role: 'Full-stack development', featured: true, accent: 'neutral',
    stack: ['React', 'Tailwind CSS', 'PWA'], cover: max, gallery: [], links: [],
    sections: [{ title: 'Overview', body: 'A full-stack travel agency PWA for booking and management, built with React and Tailwind CSS.' }],
  },
  {
    slug: 'bim-raumdaten-viewer', title: 'BIM Raumdaten Viewer', tagline: 'Building data, in context.', category: 'Web', year: 'Ongoing', role: 'Design & development', accent: 'yellow',
    stack: ['Next.js', 'Speckle', '3D', 'BIM'], cover: ibv, gallery: [], links: [{ label: 'Open viewer', url: 'https://ibv-viewer.vercel.app/' }],
    sections: [{ title: 'Overview', body: 'A viewer for exploring heating-load data directly on 3D building models, connecting room information with its spatial context.' }],
  },
  {
    slug: 'revit-heating-load', title: 'Heating-load visualization', tagline: 'Making analytical spaces more legible.', category: 'BIM', year: 'Ongoing', role: 'BIM tooling', accent: 'neutral',
    stack: ['Revit MEP', 'Dynamo', 'Python', 'Analytical Spaces'], cover: revit, gallery: [], links: [],
    sections: [{ title: 'Overview', body: 'A Revit MEP workflow that visualizes heating-load data in analytical spaces using Dynamo and Python.' }],
  },
  {
    slug: 'wifi-rc-car', title: 'WiFi RC car', tagline: 'A small experiment in connected hardware.', category: 'Hardware', year: 'Project', role: 'Build & development', accent: 'yellow',
    stack: ['WiFi', 'Electronics', '1:24 scale'], cover: ar, gallery: [], links: [],
    sections: [{ title: 'Overview', body: 'A 1:24 scale RC car build exploring wireless control and hands-on prototyping.' }],
  },
  {
    slug: 'unreal-shooter', title: 'Unreal Shooter', tagline: 'A real-time game development experiment.', category: '3D', year: 'Archive', role: 'Game development', accent: 'neutral',
    stack: ['Unreal Engine', 'Blueprints'], cover: unreal, gallery: [], links: [{ label: 'Watch video', url: 'https://www.youtube.com/watch?v=8_7dC57lVCA' }],
    sections: [{ title: 'Overview', body: 'A shooter game project exploring real-time development in Unreal Engine.' }],
  },
  {
    slug: 'level-design', title: 'Level Design', tagline: 'Building worlds for real-time experiences.', category: '3D', year: 'Archive', role: 'Level design', accent: 'neutral',
    stack: ['Unreal Engine', 'Level design'], cover: unrealLevel, gallery: [], links: [{ label: 'Watch video', url: 'https://www.youtube.com/watch?v=gB7iR97bVvU' }],
    sections: [{ title: 'Overview', body: 'A real-time level design project from the original portfolio.' }],
  },
  {
    slug: 'augmented-reality', title: 'Augmented Reality', tagline: 'Digital ideas in the physical world.', category: '3D', year: 'Archive', role: 'Development', accent: 'neutral',
    stack: ['Augmented reality'], cover: ar, gallery: [], links: [{ label: 'Watch video', url: 'https://www.youtube.com/shorts/aGxmbuZdpS8' }],
    sections: [{ title: 'Overview', body: 'An augmented reality experiment from the original portfolio.' }],
  },
  {
    slug: 'vr-archer', title: 'VR Archer Game', tagline: 'An immersive interaction experiment.', category: '3D', year: 'Archive', role: 'Game development', accent: 'neutral',
    stack: ['Unity', 'VR', 'C#'], cover: unity, gallery: [], links: [{ label: 'Watch video', url: 'https://www.youtube.com/shorts/CSMQM8ifIH4' }],
    sections: [{ title: 'Overview', body: 'A virtual reality archery game exploring interactive experiences in Unity.' }],
  },
  {
    slug: 'arch-viz', title: 'Architectural visualization', tagline: 'Spaces imagined in light and detail.', category: '3D', year: 'Archive', role: '3D visualization', accent: 'neutral',
    stack: ['3ds Max', 'V-Ray'], cover: max, gallery: [maya], links: [{ label: 'Watch video', url: 'https://www.youtube.com/watch?v=_Vgf3ENRk7M' }, { label: '3D art', url: 'https://www.youtube.com/watch?v=Oiac47i3J9o&t=4s' }],
    sections: [{ title: 'Overview', body: 'A selection of architectural visualization and 3D art exploring modelling, lighting, texturing and rendering.' }],
  },
];
