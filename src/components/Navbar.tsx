import { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const NAV_LINKS = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.gallery'), href: '#gallery' },
    { name: t('nav.booking'), href: '#booking' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-luxury-glass py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Scissors className="text-black w-6 h-6" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight">
            Johana's <span className="text-gold">Hair Salon</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium hover:text-gold transition-colors tracking-wide uppercase"
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex items-center gap-2 border-l border-white/10 pl-8 ml-2">
            <button 
              onClick={() => setLanguage('en')}
              className={`text-xs font-bold transition-colors ${language === 'en' ? 'text-gold' : 'text-white/40 hover:text-gold'}`}
            >
              EN
            </button>
            <span className="text-white/20">|</span>
            <button 
              onClick={() => setLanguage('es')}
              className={`text-xs font-bold transition-colors ${language === 'es' ? 'text-gold' : 'text-white/40 hover:text-gold'}`}
            >
              ES
            </button>
          </div>

          <a
            href="#booking"
            className="bg-gold hover:bg-gold-light text-black px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-gold/20"
          >
            {t('nav.bookNow')}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-luxury-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium hover:text-gold transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              
              <div className="flex items-center gap-4 py-2 border-y border-white/5 my-2">
                <span className="text-gray-500 text-xs uppercase tracking-widest font-bold">{t('nav.lang')}:</span>
                <button 
                  onClick={() => { setLanguage('en'); setIsOpen(false); }}
                  className={`text-sm font-bold ${language === 'en' ? 'text-gold' : 'text-white/40'}`}
                >
                  English
                </button>
                <button 
                  onClick={() => { setLanguage('es'); setIsOpen(false); }}
                  className={`text-sm font-bold ${language === 'es' ? 'text-gold' : 'text-white/40'}`}
                >
                  Español
                </button>
              </div>

              <a
                href="#booking"
                className="bg-gold text-black px-6 py-3 rounded-full text-center font-bold"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.bookNow')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
