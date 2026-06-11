import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, MapPin, User, ArrowLeft, Star, Menu, X } from 'lucide-react';
import Lenis from '@studio-freight/lenis';
import { PROJECTS, PROJECT_IMAGES } from './constants';

// Helper functions (same as before)
const getGalleryImages = (projectId: string): string[] => {
  switch (projectId) {
    case 'humans': return Array.from({ length: 6 }, (_, i) => `/h${i + 1}.JPG`);
    case 'chri-dmaghek': return [
      '/c1.JPG',
      '/c2.JPG',
      '/c3.JPG',
      '/c4.JPG',
      '/c5.JPG',
      '/c6.WEBP',
    ];
    case 'haraka': return [
      '/k1.jpg',
      '/k2.JPG',
      '/k3.JPG',
    ];
    case 'al-hallage': return Array.from({ length: 3 }, (_, i) => `/l${i + 1}.JPG`);
    case 'chateau-magique': return Array.from({ length: 9 }, (_, i) => `/${i + 1}.JPG`);
    case 'spring-festival': return [
      '/spp.webp',
      '/sp3.jpg',
      '/sp4.jpg',
      '/sp5.jpg',
      '/sp6.jpg',
      '/sp7.jpg',
      '/sp8.jpg',
      '/sp9.jpg',
      '/sp10.jpg',
      '/sp12.jpg',
      '/sp13.jpg',
      '/sp16.jpg',
    ];
    case 'enigma': return [
      '/en1.jpeg',
      '/en2.jpeg',
      '/en3.jpeg',
      '/en4.jpeg',
      '/en5.jpeg',
      '/ennn.jpeg',
    ];
   case 'je-te-vengerai': return [
      '/2023_02_03_16_27_IMG_3617.JPG',
      '/JD0.PNG',
      '/JD.JPG',
    ];
    default: return [PROJECT_IMAGES[projectId]].filter(Boolean);
  }
};

const getExpandedDescription = (projectId: string, defaultDesc: string): string => {
  if (projectId === 'humans') {
    return `${defaultDesc} We have performed this play in several venues: Tanger (3–4 times), Rabat at Hiba Lab, and Ourika at Vallet d'Or.`;
  }
  return defaultDesc;
};

const PortfolioDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find(p => p.id === id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Project not found</h1>
          <Link to="/" className="text-[#C5A059] hover:underline">← Back to home</Link>
        </div>
      </div>
    );
  }

  const heroImage = project.gallery?.[0] || PROJECT_IMAGES[project.id] || '/fallback.jpg';
  const isJeTeVengerai = project.id === 'je-te-vengerai';
  const galleryImages = getGalleryImages(project.id);
  const expandedDesc = getExpandedDescription(project.id, project.description || project.subtitle);

  return (
    <div className="relative min-h-screen bg-[#070707] text-zinc-100">
      {/* Custom scrollbar */}
      <style>{`
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #C5A059; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #b58a47; }
      `}</style>

      {/* Fixed background with subtle glow */}
      <div className="fixed inset-0 bg-[#070707] z-[-2]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.08),transparent_70%)] z-[-1]" />

      {/* Responsive Navigation – exactly as in App.tsx (fixed, no shifting) */}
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

      {/* Main content – full‑screen cinematic style (unchanged) */}
      <div className="relative min-h-screen flex flex-col items-center justify-center py-24 px-6">
        {/* Blurred background layer */}
        <div className="absolute inset-0 z-0">
          {isJeTeVengerai ? (
            <video autoPlay loop muted playsInline className="w-full h-full object-cover blur-xl scale-110 opacity-40">
              <source src="/vme.mp4" type="video/mp4" />
            </video>
          ) : (
            <img src={heroImage} alt="" className="w-full h-full object-cover blur-xl scale-110 opacity-40" />
          )}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-5xl w-full mx-auto">
          {/* Back button */}
          <Link to="/#portfolio" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/60 hover:text-[#C5A059] transition-colors mb-8">
            <ArrowLeft size={14} /> Back to works
          </Link>

          {/* Sharp foreground image */}
          <div className="flex justify-center mb-8">
            {isJeTeVengerai ? (
              <video autoPlay loop muted playsInline className="max-h-[60vh] w-auto object-contain rounded-xl shadow-2xl">
                <source src="/vme.mp4" type="video/mp4" />
              </video>
            ) : (
              <img src={heroImage} alt={project.title} className="max-h-[60vh] w-auto object-contain rounded-xl shadow-2xl" />
            )}
          </div>

          {/* Text content */}
          <div className="text-center">
            <div className="mb-4 inline-block px-4 py-1.5 border border-white/20 rounded-full bg-black/40 backdrop-blur-sm">
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#C5A059]">{project.category}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white drop-shadow-md">{project.title}</h1>
            <p className="text-zinc-200 text-base md:text-lg max-w-2xl mx-auto my-4">{project.description || project.subtitle}</p>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-mono text-zinc-300 mb-8">
              {project.year && <span className="flex items-center gap-1"><Calendar size={12} /> {project.year}</span>}
              {project.location && <span className="flex items-center gap-1"><MapPin size={12} /> {project.location}</span>}
              {project.role && <span className="flex items-center gap-1"><User size={12} /> {project.role}</span>}
            </div>

            {/* Behind the scenes gallery – only images, no extra text */}
            <div className="mt-12 border-t border-white/10 pt-12">
              <h2 className="text-2xl font-serif text-[#C5A059] mb-8">Behind the scenes</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryImages.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${project.title} behind the scenes ${i+1}`}
                    className="w-full h-48 object-cover rounded-lg hover:scale-105 transition duration-300"
                  />
                ))}
              </div>
              {galleryImages.length > 9 && (
                <div className="mt-6 text-center">
                  <button className="text-xs font-mono text-white/60 hover:text-[#C5A059] transition-colors">
                    + {galleryImages.length - 9} more images
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 text-center text-zinc-500 text-[9px] tracking-[0.25em] relative z-10 bg-black/40 backdrop-blur-sm">
        © 2026 AMAL BOUHDID • CINEMATIC PORTFOLIO DIRECTORY
      </footer>

      {/* Floating star */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="w-11 h-11 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full flex items-center justify-center text-[#C5A059] shadow-2xl cursor-pointer"
        >
          <Star size={16} fill="currentColor" />
        </motion.div>
      </div>
    </div>
  );
};

export default PortfolioDetail;