/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Theater, 
  Mail, 
  Phone, 
  MapPin, 
  Star,
  Languages,
  ArrowDownRight,
  Sparkles,
  Briefcase,
  Calendar,
  User,
  Film,
  Award,
  BookOpen,
  Menu,
  X
} from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { 
  PROJECTS, SKILLS, LANGUAGES, Project, EDUCATION, EXPERIENCES, PROJECT_IMAGES,
  THEATRE_WORKS, CINEMA_WORKS, FESTIVALS, WORKSHOPS
} from './constants';
import ContactPage from './ContactPage';
import PortfolioDetail from './PortfolioDetail';
import { SpotlightCursor } from './components/ui/spotlight-cursor';
import { FluidParticlesBackground } from './components/ui/fluid-particles-background';

// Image paths (same as existing)
const img_spring_festival = '/ssp.jpg';
const img_enigma = '/en1.jpeg';
const img_chri_dmaghek = '/TMK_9658.JPG';
const img_humans = '/2023_02_02_19_24_IMG_3575.JPG';
const img_je_te_vengerai = '/2023_02_03_16_27_IMG_3617.JPG';
const img_haraka = '/hrk.JPG';
const img_al_hallage = '/2023_02_02_19_35_IMG_3585.JPG';
const img_bidon = '/bdn.JPG';
const img_chateau_magique = '/2023_02_02_19_16_IMG_3561.JPG';
const img_portrait_raw = '/IMG_3054.PNG';
const img_hero_bg_raw = '/me.PNG';

// Fallbacks (same)
const FALLBACKS: Record<string, string> = {
  'spring-festival': 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=600&auto=format&fit=crop',
  'enigma': 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop',
  'chri-dmaghek': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop',
  'humans': 'https://images.unsplash.com/photo-1503095391755-111c18379050?q=80&w=600&auto=format&fit=crop',
  'je-te-vengerai': 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600&auto=format&fit=crop',
  'haraka': 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop',
  'al-hallage': 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?q=80&w=600&auto=format&fit=crop',
  'bidon': 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop',
  'chateau-magique': 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=600&auto=format&fit=crop',
  'portrait-fallback': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
  'hero-fallback': 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?q=80&w=1200&auto=format&fit=crop'
};

const StaticImageWithFallback = ({ src, alt, fallbackKey, className, ...props }: any) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const fallback = FALLBACKS[fallbackKey] || 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?q=80&w=600&auto=format&fit=crop';
  return <img {...props} src={currentSrc} className={className} alt={alt} onError={() => { if (currentSrc !== fallback) setCurrentSrc(fallback); }} />;
};

// ---------- ProjectCard (unchanged) ----------
const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const imageSrc = PROJECT_IMAGES[project.id];
  return (
    <Link to={`/portfolio/${project.id}`} className="block group">
      <motion.div
        layout
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
        className="relative h-[450px] overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-900/80 flex flex-col justify-end p-8 perspective-1000 cursor-pointer"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          {imageSrc ? (
            <StaticImageWithFallback 
              src={imageSrc} 
              fallbackKey={project.id}
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[0.16, 1, 0.3, 1] group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-zinc-700">
              <Theater size={40} className="stroke-1" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-95 transition-opacity duration-500 group-hover:opacity-100 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-zinc-950/85 z-10" />
        </div>
        <div className="absolute top-6 right-6 z-20">
          <span className="text-[9px] uppercase tracking-[0.3em] px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-[#C5A059] font-mono">
            {project.category}
          </span>
        </div>
        <div className="relative z-20 transition-all duration-500 transform group-hover:translate-y-[-4px]">
          <span className="font-mono text-[10px] tracking-widest text-[#C5A059] opacity-90 block mb-1">
            {project.year} {project.location ? `• ${project.location}` : ''}
          </span>
          <h3 className="font-serif text-3xl font-bold tracking-tight mb-2 text-white group-hover:text-amber-100 transition-colors">
            {project.title}
          </h3>
          <p className="text-zinc-300 text-sm font-light leading-relaxed mb-4">
            {project.description || project.subtitle}
          </p>
          {project.role && (
            <div className="text-xs text-zinc-400 font-mono flex items-center gap-1.5 mb-2">
              <Sparkles size={11} className="text-[#C5A059]" /> {project.role}
            </div>
          )}
          <div className="h-[1px] w-0 group-hover:w-full bg-[#C5A059]/40 transition-all duration-750 mb-4" />
          <div className="flex items-center gap-2 text-[9px] uppercase font-bold tracking-[0.2em] text-[#C5A059]/80 group-hover:text-white transition-colors">
            Explore Details <ArrowDownRight size={12} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
          </div>
        </div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-brand-gold/5 blur-[120px] rounded-full group-hover:bg-[#C5A059]/10 transition-all duration-1000 pointer-events-none" />
      </motion.div>
    </Link>
  );
};

// ---------- Horizontal Infinite Scroll Gallery (unchanged) ----------
const InfiniteScrollGallery = () => {
  const localImages = [
    '/h5.JPG', '/en3.jpeg', '/en1.jpeg', '/TMK_9658.JPG',
    '/2023_02_02_19_24_IMG_3575.JPG', '/2023_02_03_16_27_IMG_3617.JPG',
    '/hrk.JPG', '/2023_02_02_19_35_IMG_3585.JPG', '/bdn.JPG',
    '/2023_02_02_19_16_IMG_3561.JPG', '/sp3.jpg', '/h.JPG'
  ];
  const duplicatedImages = [...localImages, ...localImages];

  return (
    <div className="relative w-full overflow-hidden bg-black py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,160,89,0.08),transparent_60%)] pointer-events-none" />
      <div className="scroll-container w-full overflow-hidden">
        <div className="infinite-scroll flex gap-6 w-max">
          {duplicatedImages.map((src, idx) => (
            <div
              key={idx}
              className="group flex-shrink-0 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-[#C5A059]/30"
            >
              <img
                src={src}
                alt={`Gallery ${idx % localImages.length + 1}`}
                className="w-full h-full object-cover transition-all duration-700 group-hover:brightness-110"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes scroll-right {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .infinite-scroll { animation: scroll-right 25s linear infinite; }
        .scroll-container {
          mask: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
          -webkit-mask: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
        }
        @media (max-width: 768px) { .infinite-scroll { animation-duration: 18s; } }
      `}</style>
    </div>
  );
};

// ---------- Homepage component ----------
function HomePage() {
  const containerRef = useRef(null);
  const [filter, setFilter] = useState<'All' | 'Theater' | 'Cinema' | 'Workshop' | 'Organization'>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const filteredProjects = PROJECTS.filter(p => filter === 'All' || p.category === filter);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);
  const heroImageScale = useTransform(scrollYProgress, [0, 0.15], [1.05, 1.25]);

  // Ref and viewport trigger for Engagement section animation
  const engagementRef = useRef<HTMLElement>(null);
  const isInView = useInView(engagementRef, { once: true, amount: 0.3 });

  // Handle direct hash links
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  // Words for the animated heading
  const headingWords = ["Let's", "Create", "Together"];

  // Close mobile menu when a link is clicked
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#070707] text-zinc-100 font-sans selection:bg-[#C5A059] selection:text-black">
      <div className="fixed inset-0 bg-[#070707] z-[-2]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(44,24,16,0.15),transparent_70%)] z-[-1]" />
      
      {/* Fluid particles background */}
      <FluidParticlesBackground particleCount={400} noiseIntensity={0.002} particleSize={{ min: 0.5, max: 1.8 }} />

      {/* Responsive Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-4 md:p-8 flex justify-between items-center bg-gradient-to-b from-black/85 to-transparent backdrop-blur-xs">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-serif text-xl tracking-wider text-white font-semibold z-50"
        >
          AMAL <span className="text-[#C5A059] font-sans text-sm font-light tracking-[0.2em] ml-1">BOUHDID</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex gap-5 md:gap-6 font-mono text-[9px] tracking-[0.2em] uppercase text-zinc-400">
          <a href="/#portfolio" className="hover:text-[#C5A059] transition-colors py-1">Works</a>
          <a href="/#about" className="hover:text-[#C5A059] transition-colors py-1">Timeline</a>
          <a href="/#theatre" className="hover:text-[#C5A059] transition-colors py-1">Theatre</a>
          <a href="/#cinema" className="hover:text-[#C5A059] transition-colors py-1">Cinema</a>
          <a href="/#festivals" className="hover:text-[#C5A059] transition-colors py-1">Festivals</a>
          <a href="/#workshops" className="hover:text-[#C5A059] transition-colors py-1">Workshops</a>
          <Link to="/contact" className="hover:text-[#C5A059] transition-colors py-1">Contact</Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white z-50 focus:outline-none"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile slide‑in menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className="fixed top-0 right-0 h-screen w-64 bg-black/95 backdrop-blur-lg z-40 shadow-xl border-l border-white/10"
            >
              <div className="flex flex-col items-start gap-6 p-8 pt-24 font-mono text-xs uppercase tracking-wider text-zinc-300">
                <a href="/#portfolio" onClick={closeMenu} className="hover:text-[#C5A059] transition-colors">Works</a>
                <a href="/#about" onClick={closeMenu} className="hover:text-[#C5A059] transition-colors">Timeline</a>
                <a href="/#theatre" onClick={closeMenu} className="hover:text-[#C5A059] transition-colors">Theatre</a>
                <a href="/#cinema" onClick={closeMenu} className="hover:text-[#C5A059] transition-colors">Cinema</a>
                <a href="/#festivals" onClick={closeMenu} className="hover:text-[#C5A059] transition-colors">Festivals</a>
                <a href="/#workshops" onClick={closeMenu} className="hover:text-[#C5A059] transition-colors">Workshops</a>
                <Link to="/contact" onClick={closeMenu} className="hover:text-[#C5A059] transition-colors">Contact</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section – unchanged */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div style={{ scale: heroImageScale, opacity: 0.55 }} className="w-full h-full animate-[pulse_10s_infinite_alternate]">
            <StaticImageWithFallback src={img_hero_bg_raw} fallbackKey="hero-fallback" alt="Amal Bouhdid Dramatic Portrait" className="w-full h-full object-cover object-center scale-105" />
          </motion.div>
          <div className="absolute inset-0 bg-radial-gradient(circle_at_center,transparent_30%,rgba(7,7,7,0.95)_100%)" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/20 to-[#070707]/85" />
        </div>
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6 px-4 py-1.5 border border-white/10 rounded-full bg-black/60 backdrop-blur-md">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#C5A059] font-medium">Actress • EVENT COORDINATOR • Project Manager</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="relative select-none">
            <h1 className="text-[11vw] leading-[0.95] font-serif font-bold tracking-tighter text-white mix-blend-lighten">AMAL <br /><span className="text-stroke tracking-normal opacity-90">BOUHDID</span></h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-8 font-light italic text-lg md:text-xl text-zinc-300 max-w-2xl leading-relaxed font-serif"
          >
            "Bringing stories to life through theatre, cinema and cultural events"
          </motion.p>

          {/* Discreet line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-4 text-xs md:text-sm font-mono text-zinc-400"
          >
            Available for internships, acting roles & event projects
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-8 animate-bounce cursor-pointer z-20">
            <a href="#portfolio" className="text-zinc-500 hover:text-[#C5A059] transition-colors flex flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-widest border-b border-white/30 hover:border-[#C5A059]/40 pb-1">
              <span>Scroll to Explore</span>
              <ArrowDownRight size={14} className="rotate-45 text-[#C5A059]" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Portfolio Grid (unchanged) */}
      <section id="portfolio" className="py-32 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C5A059] block mb-2">[ My Portfolio ]</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 flex items-center gap-3">Selected Works <Theater className="text-[#C5A059]" size={28} /></h2>
            <p className="text-zinc-400 font-light leading-relaxed">Explore 6+ years of specialized works. Filter between theater roles, physical movement workshops, cinema projections, and major festival setups.</p>
            <div className="flex flex-wrap gap-2.5 mt-8">
              {(['All', 'Theater', 'Cinema', 'Workshop', 'Organization'] as const).map((cat) => (
                <button key={cat} onClick={() => setFilter(cat)} className={`text-[9px] uppercase tracking-[0.2em] px-4 py-2.5 rounded-full border transition-all duration-300 ${filter === cat ? 'border-[#C5A059] text-[#C5A059] bg-[#C5A059]/10' : 'border-zinc-900 text-zinc-500 bg-zinc-950/40 hover:text-zinc-300 hover:border-zinc-800'}`}>{cat}</button>
              ))}
            </div>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 px-4 py-2 bg-zinc-950 border border-zinc-900/50 rounded-lg self-end">[{filteredProjects.length} Stories Found]</div>
        </div>
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* About Section – unchanged */}
      <section id="about" className="py-32 bg-zinc-950/45 border-y border-zinc-900/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="aspect-[4/5] bg-zinc-900 rounded-3xl overflow-hidden relative border border-zinc-800/80 shadow-2xl group flex items-center justify-center p-4 lg:sticky lg:top-24">
            <StaticImageWithFallback src={img_portrait_raw} fallbackKey="portrait-fallback" alt="Amal Bouhdid Headshot" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6 p-5 bg-zinc-950/80 backdrop-blur-md rounded-2xl border border-white/10">
              <h3 className="text-white font-serif text-2xl font-bold mb-1">Amal Bouhdid</h3>
              <p className="text-[#C5A059] text-[10px] font-mono uppercase tracking-[0.2em] font-medium">Actress & Event Manager</p>
              <p className="text-zinc-400 text-[9px] font-mono mt-1">Tangier, Morocco</p>
            </div>
          </motion.div>
          <div className="space-y-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C5A059] block mb-2">[ Personal Profile ]</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Artistic & Operations DNA</h2>
              <p className="text-zinc-300 leading-relaxed text-md font-light">
                For me, every project begins with a story. Whether on stage, behind the scenes of a cultural event, or collaborating with creative teams, I am driven by the desire to create experiences that connect people, inspire emotions and leave a lasting impact.
              </p>
              <p className="text-zinc-400 leading-relaxed text-sm font-light mt-4">
                With 6 years of experience in theatre, cinema and artistic event management, I combine performance, creativity and organization to bring ambitious ideas to life. My academic studies in Data Science for Economics and Finance provide a structured mindset that helps me manage projects efficiently while preserving the human and artistic dimensions at the heart of every experience.
              </p>
              <div className="mt-6 pt-4 border-t border-zinc-900/40">
                <div className="flex flex-wrap gap-4 mb-4">
                  {LANGUAGES.map((lang) => (
                    <div key={lang.name} className="text-center">
                      <div className="font-mono text-[10px] text-[#C5A059] uppercase tracking-wider">{lang.name}</div>
                      <div className="text-[9px] text-zinc-500">{lang.level}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((skill) => (
                    <span key={skill} className="text-[8px] px-2 py-1 border border-[#C5A059]/30 text-[#C5A059] rounded-full uppercase tracking-wider">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold border-b border-zinc-900 pb-3 flex items-center gap-2 text-white"><Briefcase size={18} className="text-[#C5A059]" /> Experience & Roles</h3>
              <div className="relative border-l border-zinc-900 pl-6 ml-3 space-y-8">
                {EXPERIENCES.map((exp, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative cursor-default group">
                    <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-700 border border-zinc-950 group-hover:bg-[#C5A059] group-hover:scale-110 transition-all duration-300" />
                    <span className="font-mono text-[9px] text-[#C5A059] tracking-wider uppercase block mb-1">{exp.period}</span>
                    <h4 className="font-sans text-md font-bold text-white group-hover:text-[#C5A059] transition-colors">{exp.role}</h4>
                    <p className="text-xs text-zinc-500 font-mono mb-2">{exp.company}</p>
                    <p className="text-zinc-400 text-xs font-light leading-relaxed">{exp.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-zinc-900/40">
              <div>
                <h4 className="text-[#C5A059] text-[10px] font-mono uppercase tracking-[0.2em] mb-4">University Education</h4>
                <div className="space-y-5">
                  {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="text-xs leading-relaxed">
                      <p className="text-zinc-100 font-medium">{edu.degree}</p>
                      <p className="text-zinc-500 text-[9px] uppercase font-mono mt-0.5">{edu.school} • {edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Theatre Timeline – unchanged */}
      <section id="theatre" className="py-32 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C5A059]">[ Scenic Experience ]</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Theatre <span className="italic text-[#C5A059]">Timeline</span></h2>
          <div className="w-12 h-px bg-[#C5A059] mx-auto mt-4" />
        </div>
        <div className="space-y-8">
          {THEATRE_WORKS.map((work, idx) => (
            <motion.div key={work.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="relative pl-6 border-l border-[#C5A059]/30 hover:border-[#C5A059] transition-colors group">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#C5A059] border-2 border-[#070707]" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div className="md:w-1/4"><div className="font-serif text-3xl text-[#C5A059]">{work.year}</div><div className="text-xs font-mono text-zinc-500 mt-1">{work.group}</div></div>
                <div className="md:w-3/4">
                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#C5A059] transition-colors">{work.title}</h3>
                  <p className="text-sm text-zinc-400 mt-1 mb-3">{work.venue}</p>
                  <p className="text-zinc-300 text-sm leading-relaxed">{work.description}</p>
                  {work.projectId && <Link to={`/portfolio/${work.projectId}`} className="inline-flex items-center gap-1 text-[10px] font-mono text-[#C5A059] hover:text-white transition-colors mt-3">View project <ArrowDownRight size={10} /></Link>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cinema Section – unchanged */}
      <section id="cinema" className="py-32 bg-zinc-950/45 border-y border-zinc-900/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C5A059]">[ Screen ]</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Cinema <span className="italic text-[#C5A059]">Experience</span></h2>
            <div className="w-12 h-px bg-[#C5A059] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CINEMA_WORKS.map((film, idx) => (
              <motion.div key={film.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-black/40 border border-zinc-800 rounded-2xl p-6 hover:border-[#C5A059]/40 transition-all group">
                <div className="flex justify-between items-start"><span className="text-[8px] font-mono text-[#C5A059] border border-[#C5A059]/30 px-2 py-0.5 rounded-full uppercase tracking-wider">{film.type}</span><span className="text-xs text-zinc-500">{film.year}</span></div>
                <h3 className="font-serif text-2xl font-bold text-white mt-3 mb-1 group-hover:text-[#C5A059] transition-colors">{film.title}</h3>
                <p className="text-xs font-mono text-zinc-400">Directed by {film.director}</p>
                {film.projectId && <Link to={`/portfolio/${film.projectId}`} className="inline-flex items-center gap-1 text-[10px] font-mono text-[#C5A059] hover:text-white transition-colors mt-4">Discover <ArrowDownRight size={10} /></Link>}
              </motion.div>
            ))}
          </div>
          <div className="mt-8 p-6 bg-black/40 border border-zinc-800 rounded-2xl">
            <h3 className="font-serif text-xl text-[#C5A059] mb-2">Dubbing</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">Experienced in voice dubbing and vocal interpretation across Arabic, French, and English. Able to adapt tone, emotion, and rhythm to different characters and audiovisual styles while maintaining natural delivery and expressive performance.</p>
          </div>
        </div>
      </section>

      {/* Festivals Section – glass cards with logos (unchanged) */}
      <section id="festivals" className="py-32 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C5A059]">[ Stage Presence ]</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Festivals & <span className="italic text-[#C5A059]">Events</span></h2>
          <div className="w-12 h-px bg-[#C5A059] mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FESTIVALS.map((fest, idx) => {
            const imageMap: Record<string, string> = {
              'spring-festival': '/spring-festival.webp',
              'enigma': '/Enigma.jpg',
              'trikna-fen': '/trikna-fen.jpg',
              'aji-tfarej': '/aji-tfarej.png',
              'danse-contemporaine': '/danse-contemporaine.png',
            };
            const imagePath = imageMap[fest.id] || null;

            return (
              <motion.div
                key={fest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-[#C5A059]/50 transition-all duration-500 hover:shadow-xl hover:shadow-[#C5A059]/10 hover:-translate-y-1"
              >
                <div className="flex justify-center mb-4 h-20">
                  {imagePath && (
                    <img
                      src={imagePath}
                      alt={fest.name}
                      className="h-full w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallbackDiv = e.currentTarget.parentElement?.nextElementSibling;
                        if (fallbackDiv) fallbackDiv.classList.remove('hidden');
                      }}
                    />
                  )}
                  <div className={`text-center ${imagePath ? 'hidden' : ''}`}>
                    <div className="text-5xl font-serif text-[#C5A059]/30 group-hover:text-[#C5A059]/60 transition-colors">
                      {(idx+1).toString().padStart(2,'0')}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white mt-2 group-hover:text-[#C5A059] transition-colors">
                      {fest.name}
                    </h3>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="font-serif text-xl font-bold text-white mb-1 group-hover:text-[#C5A059] transition-colors">
                    {fest.name}
                  </h3>
                  <p className="text-xs font-mono text-[#C5A059] mt-1">{fest.edition}</p>
                  <p className="text-zinc-400 text-sm mt-3 leading-relaxed">{fest.venues}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Workshops Section – unchanged */}
      <section id="workshops" className="py-32 bg-zinc-950/45 border-y border-zinc-900/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C5A059]">[ Continuous Training ]</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Workshops & <span className="italic text-[#C5A059]">Formations</span></h2>
            <div className="w-12 h-px bg-[#C5A059] mx-auto mt-4" />
          </div>
          <div className="space-y-6">
            {WORKSHOPS.map((ws, idx) => (
              <motion.div key={ws.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="flex gap-4 p-4 border-b border-zinc-900/40 last:border-0">
                <div className="w-12 h-12 rounded-full border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] text-xl flex-shrink-0">◈</div>
                <div><h3 className="font-serif text-xl text-white">{ws.title}</h3><p className="text-zinc-400 text-sm mt-1 leading-relaxed">{ws.description}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal Infinite Scroll Gallery – unchanged */}
      <InfiniteScrollGallery />

      {/* ========== REDESIGNED ENGAGEMENT SECTION with animated heading and CV button ========== */}
      <motion.section
        ref={engagementRef}
        id="contact"
        className="py-32 bg-black overflow-hidden relative"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.1, 1] }}
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] rounded-full border border-[#C5A059]/20 animate-[spin_20s_linear_infinite] opacity-30" />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-[#C5A059]/10 animate-[spin_15s_linear_infinite_reverse] opacity-20" />
        </div>

        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-[#C5A059] block mb-4"
          />

          {/* Animated heading */}
          <div className="flex flex-wrap justify-center gap-x-2 md:gap-x-4 mb-6">
            {headingWords.map((word, idx) => (
              <motion.span
                key={idx}
                initial={{ filter: "blur(12px)", opacity: 0, y: 20 }}
                animate={isInView ? { filter: "blur(0px)", opacity: 1, y: 0 } : { filter: "blur(12px)", opacity: 0, y: 20 }}
                transition={{ delay: 0.4 + idx * 0.12, duration: 0.6, ease: "easeOut" }}
                className={`text-5xl md:text-7xl font-serif font-bold tracking-tight ${
                  idx === 0 ? "text-white" : idx === 1 ? "italic text-[#C5A059]" : "italic text-[#C5A059]"
                }`}
              >
                {word}{" "}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto mb-12 font-light"
          >
            Your next role, your next story, your next emotion — let’s give it life.
          </motion.p>

          {/* Write me a message button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 1.0, duration: 0.5 }}
          >
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-10 py-4 bg-transparent border-2 border-[#C5A059] rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_20px_rgba(197,160,89,0.5)]"
              >
                <span className="relative z-10 text-[#C5A059] font-mono text-xs uppercase tracking-[0.3em] group-hover:text-black transition-colors duration-300">
                  Write me a message
                </span>
                <div className="absolute inset-0 bg-[#C5A059] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.button>
            </Link>
          </motion.div>

          {/* CV download button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-4"
          >
            <a
              href="/Artistic-cv-English.pdf"
              download="Artistic-cv-English.pdf"
              className="text-zinc-500 hover:text-[#C5A059] transition-colors text-xs font-mono uppercase tracking-wider border-b border-white/30 hover:border-[#C5A059]/40 pb-1 inline-block"
            >
              Download CV
            </a>
          </motion.div>

          {/* Contact row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-mono text-zinc-500"
          >
            <a href="mailto:amalbouhdid48@gmail.com" className="group flex items-center gap-2 transition-all duration-300 hover:text-[#C5A059] hover:-translate-y-1">
              <Mail size={14} className="transition-colors group-hover:text-[#C5A059]" />
              <span className="border-b border-transparent group-hover:border-[#C5A059]/50 pb-0.5">amalbouhdid48@gmail.com</span>
            </a>
            <a href="tel:0691206348" className="group flex items-center gap-2 transition-all duration-300 hover:text-[#C5A059] hover:-translate-y-1">
              <Phone size={14} className="transition-colors group-hover:text-[#C5A059]" />
              <span className="border-b border-transparent group-hover:border-[#C5A059]/50 pb-0.5">0691206348</span>
            </a>
            <div className="group flex items-center gap-2 transition-all duration-300 hover:text-[#C5A059] hover:-translate-y-1">
              <MapPin size={14} className="transition-colors group-hover:text-[#C5A059]" />
              <span className="border-b border-transparent group-hover:border-[#C5A059]/50 pb-0.5">Tangier, Morocco</span>
            </div>
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,160,89,0.08),transparent_70%)] pointer-events-none" />
      </motion.section>

      {/* Footer – unchanged */}
      <footer className="py-12 px-6 border-t border-white/10 text-center text-zinc-500 text-[9px] tracking-[0.25em] relative z-10 bg-black/40 backdrop-blur-sm">
        © 2026 AMAL BOUHDID • CINEMATIC PORTFOLIO DIRECTORY
      </footer>

      {/* Floating Star */}
      <div className="fixed bottom-8 right-8 z-55">
        <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-11 h-11 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full flex items-center justify-center text-[#C5A059] shadow-2xl cursor-pointer">
          <Star size={16} fill="currentColor" />
        </motion.div>
      </div>
    </div>
  );
}

// Main App with Routing (unchanged)
export default function App() {
  return (
    <BrowserRouter>
      <SpotlightCursor />
      <FluidParticlesBackground particleCount={400} noiseIntensity={0.002} particleSize={{ min: 0.5, max: 1.8 }} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/portfolio/:id" element={<PortfolioDetail />} />
      </Routes>
    </BrowserRouter>
  );
}