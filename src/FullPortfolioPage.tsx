import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, User, Plus, Minus, Star } from 'lucide-react';
import Lenis from '@studio-freight/lenis';
import { PROJECTS, PROJECT_IMAGES } from './constants';

const FullPortfolioPage = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Lenis smooth scroll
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

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Gallery images per project (as uploaded)
  const getGalleryImages = (projectId: string): string[] => {
    switch (projectId) {
      case 'humans':
        return Array.from({ length: 6 }, (_, i) => `/h${i + 1}.JPG`);
      case 'chri-dmaghek':
        return Array.from({ length: 4 }, (_, i) => `/c${i + 1}.JPG`);
      case 'haraka':
        return Array.from({ length: 3 }, (_, i) => `/k${i + 1}.JPG`);
      case 'al-hallage':
        return Array.from({ length: 2 }, (_, i) => `/l${i + 1}.JPG`);
      case 'chateau-magique':
        return Array.from({ length: 9 }, (_, i) => `/${i + 1}.JPG`);
      default:
        // fallback: use main image or empty
        const mainImg = PROJECT_IMAGES[projectId];
        return mainImg ? [mainImg] : [];
    }
  };

  // Custom expanded description for specific projects
  const getExpandedDescription = (projectId: string, defaultDesc: string): string => {
    if (projectId === 'humans') {
      return `${defaultDesc} We have performed this play in several venues: Tanger (3–4 times), Rabat at Hiba Lab, and Ourika at Vallet d'Or.`;
    }
    return defaultDesc;
  };

  return (
    <div className="relative min-h-screen bg-[#070707] text-zinc-100 overflow-y-scroll snap-y snap-mandatory">
      {/* Custom scrollbar */}
      <style>{`
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #C5A059; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #b58a47; }
      `}</style>

      {/* Fixed background */}
      <div className="fixed inset-0 bg-[#070707] z-[-2]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(44,24,16,0.15),transparent_70%)] z-[-1]" />

      {/* Navigation (identical to App) */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-8 flex justify-between items-center bg-gradient-to-b from-black/85 to-transparent backdrop-blur-xs">
        <Link to="/" className="font-serif text-xl tracking-wider text-white font-semibold">
          AMAL <span className="text-[#C5A059] font-sans text-sm font-light tracking-[0.2em] ml-1">BOUHDID</span>
        </Link>
        <div className="flex gap-6 md:gap-8 font-mono text-[9px] tracking-[0.25em] uppercase text-zinc-400">
          <a href="/#portfolio" className="hover:text-[#C5A059] transition-colors py-1">Works</a>
          <a href="/#about" className="hover:text-[#C5A059] transition-colors py-1">Timeline</a>
          <Link to="/full-portfolio" className="hover:text-[#C5A059] transition-colors py-1 text-white border-b border-[#C5A059]/40 pb-0.5">
            Portfolio
          </Link>
          <Link to="/contact" className="hover:text-[#C5A059] transition-colors py-1">Contact</Link>
        </div>
      </nav>

      {/* Cinematic chapters – one per project */}
      {PROJECTS.map((project, idx) => {
        const heroImage = project.gallery?.[0] || PROJECT_IMAGES[project.id] || '/fallback.jpg';
        const isJeTeVengerai = project.id === 'je-te-vengerai';
        const isColor = idx % 2 === 0;
        const isExpanded = expandedId === project.id;
        const galleryImages = getGalleryImages(project.id);
        const expandedDesc = getExpandedDescription(project.id, project.description || project.subtitle);

        return (
          <section
            key={project.id}
            className={`relative flex flex-col items-center justify-center overflow-hidden snap-start transition-all duration-500 ${
              isExpanded ? 'min-h-screen h-auto' : 'h-screen'
            }`}
          >
            {/* Background media */}
            <div className="absolute inset-0 z-0">
              {isJeTeVengerai ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`w-full h-full object-cover ${!isColor ? 'grayscale' : ''}`}
                >
                  <source src="/vme.MOV" type="video/mp4" />
                </video>
              ) : (
                <img
                  src={heroImage}
                  alt={project.title}
                  className={`w-full h-full object-cover object-center ${!isColor ? 'grayscale' : ''}`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
            </div>

            {/* Main content */}
            <div className="relative z-10 text-center px-4 max-w-3xl mx-auto py-20">
              <div className="mb-6 inline-block px-4 py-1.5 border border-white/20 rounded-full bg-black/40 backdrop-blur-sm">
                <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#C5A059]">
                  {project.category}
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 text-white drop-shadow-md">
                {project.title}
              </h1>
              <p className="text-zinc-200 text-lg md:text-xl max-w-2xl mx-auto mb-6 drop-shadow-sm">
                {project.description || project.subtitle}
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm font-mono text-zinc-300 mb-8 drop-shadow-sm">
                {project.year && <span className="flex items-center gap-1"><Calendar size={14} /> {project.year}</span>}
                {project.location && <span className="flex items-center gap-1"><MapPin size={14} /> {project.location}</span>}
                {project.role && <span className="flex items-center gap-1"><User size={14} /> {project.role}</span>}
              </div>

              {/* Expand button */}
              <button
                onClick={() => toggleExpand(project.id)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/80 hover:text-[#C5A059] transition-colors border-b border-white/30 hover:border-[#C5A059]/50 pb-1 font-mono"
              >
                {isExpanded ? (
                  <>Show less <Minus size={14} /></>
                ) : (
                  <>View story <Plus size={14} /></>
                )}
              </button>
            </div>

            {/* Expandable detail section */}
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full bg-black/60 backdrop-blur-lg py-16 px-6 md:px-12 border-t border-white/10"
              >
                <div className="max-w-6xl mx-auto">
                  <h3 className="text-2xl font-serif text-[#C5A059] mb-8 text-center">Behind the scenes</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    <div className="space-y-4">
                      <p className="text-zinc-300 leading-relaxed">
                        {expandedDesc}
                      </p>
                      <p className="text-zinc-400 text-sm italic">
                        ✦ {project.year} – {project.location || 'Various locations'}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {galleryImages.slice(0, 6).map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt={`${project.title} detail ${i + 1}`}
                          className="w-full h-32 object-cover rounded-lg hover:scale-105 transition duration-300"
                        />
                      ))}
                    </div>
                  </div>
                  {galleryImages.length > 6 && (
                    <div className="mt-8 text-center">
                      <button className="text-xs font-mono text-white/60 hover:text-[#C5A059] transition-colors">
                        + {galleryImages.length - 6} more images
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Project counter */}
            <div className="absolute bottom-8 left-8 z-10 font-mono text-[9px] text-white/40 tracking-wider">
              {String(idx + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </div>
          </section>
        );
      })}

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

export default FullPortfolioPage;