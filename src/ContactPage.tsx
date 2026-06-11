import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, Star, Menu, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { ParticleTextEffect } from './components/ui/ParticleTextEffect';

const ContactPage = () => {
  const containerRef = useRef(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  // Reset state when route changes to /contact
  useEffect(() => {
    if (location.pathname === '/contact') {
      setHeroVisible(true);
      setAnimationComplete(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location]);

  // Initial scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Auto‑scroll to the form card when animation completes, then hide hero
  useEffect(() => {
    if (animationComplete && formCardRef.current) {
      const navbarHeight = 80;
      const rect = formCardRef.current.getBoundingClientRect();
      const absoluteY = window.scrollY + rect.top;
      const targetY = absoluteY - navbarHeight;
      
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      
      setTimeout(() => {
        setHeroVisible(false);
      }, 500);
    }
  }, [animationComplete]);

  const closeMenu = () => setMobileMenuOpen(false);

  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    message: '' 
  });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: null, message: '' });
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setIsLoading(true);
    try {
      const now = new Date();
      const formattedDateTime = now.toLocaleString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        from_phone: formData.phone || 'Non fourni',
        message: formData.message,
        to_name: 'Amal Bouhdid',
        reply_to: formData.email,
        sent_date: formattedDateTime
      };
      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      if (response.status === 200) {
        setStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else throw new Error('Failed');
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to send. Please try again later.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#070707] text-zinc-100">
      <div className="fixed inset-0 bg-[#070707] z-[-2]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(44,24,16,0.15),transparent_70%)] z-[-1]" />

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
          <Link to="/contact" className="hover:text-[#C5A059] transition-colors py-1 text-white border-b border-[#C5A059]/40 pb-0.5">
            Contact
          </Link>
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

      {/* Hero Section (only when visible) */}
      {heroVisible && (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <ParticleTextEffect 
            text="Let's create together" 
            onComplete={() => setAnimationComplete(true)} 
          />
          <div className="absolute inset-0 bg-black/30 pointer-events-none" />
          <motion.div 
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="relative z-10 text-center px-4 max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6 px-4 py-1.5 border border-white/20 rounded-full bg-black/40 backdrop-blur-sm inline-block"
            >
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#C5A059]">Start a conversation</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-8xl font-serif font-bold tracking-tighter text-white drop-shadow-lg"
            >
              Let’s <span className="italic text-[#C5A059]">create</span><br />together
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-6 text-lg md:text-xl text-zinc-200 max-w-xl mx-auto font-light drop-shadow"
            >
              Your next project deserves a story. Let’s write it together.
            </motion.p>
          </motion.div>
        </section>
      )}

      {/* Form + Image Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 pb-16 pt-24 md:pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT COLUMN: FORM CARD */}
          <div
            ref={formCardRef}
            className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 md:p-8 backdrop-blur-sm"
          >
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Get in Touch</h1>
            <p className="text-zinc-400 text-sm mb-8 border-b border-zinc-900 pb-4">
              I'd love to hear about your project or collaboration idea.
            </p>
            
            {status.type === 'success' && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 text-sm">
                {status.message}
              </div>
            )}
            {status.type === 'error' && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Name <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Email <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-black/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Phone <span className="text-zinc-600 text-[9px]">(optional)</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-black/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                  placeholder="+212 XXX XXX XXX"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Message <span className="text-[#C5A059]">*</span>
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-black/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#C5A059] transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full bg-[#C5A059] hover:bg-[#b58a47] text-black font-mono text-xs uppercase tracking-wider py-3 rounded-lg flex items-center justify-center gap-2 transition-all font-semibold group ${
                  isLoading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN: IMAGE */}
          <div className="flex flex-col justify-center">
            <div className="rounded-2xl overflow-hidden border border-zinc-800/50 shadow-2xl">
              <img 
                src="/cnn.png" 
                alt="Amal Bouhdid" 
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/600x800?text=Amal'; }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Engagement Section with CV button */}
      <section className="py-24 bg-black overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <a href="mailto:amalbouhdid48@gmail.com" className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl hover:border-[#C5A059]/40 transition">
              <Mail className="mx-auto mb-2 text-[#C5A059]" />
              <div className="text-xs font-mono uppercase tracking-widest text-[#C5A059] mb-1">Email Me</div>
              <div className="text-[11px] font-mono text-zinc-400">amalbouhdid48@gmail.com</div>
            </a>
            <a href="tel:0691206348" className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl hover:border-[#C5A059]/40 transition">
              <Phone className="mx-auto mb-2 text-[#C5A059]" />
              <div className="text-xs font-mono uppercase tracking-widest text-[#C5A059] mb-1">Call Me</div>
              <div className="text-sm font-mono text-zinc-400">0691206348</div>
            </a>
            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl">
              <MapPin className="mx-auto mb-2 text-[#C5A059]" />
              <div className="text-xs font-mono uppercase tracking-widest text-[#C5A059] mb-1">Current Base</div>
              <div className="text-xs font-mono text-zinc-400">Tanger, Maroc</div>
            </div>
          </div>

          {/* CV download button */}
          <div className="mt-6">
            <a href="/Artistic-cv-English.pdf" download="Artistic-cv-English.pdf">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-8 py-3 bg-transparent border border-[#C5A059]/60 rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_15px_rgba(197,160,89,0.3)] mx-auto"
              >
                <span className="relative z-10 text-[#C5A059] font-mono text-xs uppercase tracking-[0.3em] group-hover:text-black transition-colors duration-300">
                  Download CV
                </span>
                <div className="absolute inset-0 bg-[#C5A059] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.button>
            </a>
          </div>

          <div className="pt-16 mt-16 border-t border-zinc-900/60 text-zinc-500 text-[9px] tracking-[0.25em]">
            © 2026 AMAL BOUHDID • CINEMATIC PORTFOLIO DIRECTORY
          </div>
        </div>
      </section>

      {/* Ambient light and floating star */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-900/5 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-8 right-8 z-50">
        <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="w-11 h-11 bg-zinc-900 rounded-full flex items-center justify-center text-[#C5A059] cursor-pointer">
          <Star size={16} fill="currentColor" />
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;