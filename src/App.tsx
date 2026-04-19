import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import StyleBuilder from './components/StyleBuilder';
import WhatsAppButton from './components/WhatsAppButton';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export default function App() {
  const { t } = useLanguage();
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed = localStorage.getItem('salon_offer_dismissed');
      if (!dismissed) setShowPopup(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const dismissPopup = () => {
    setShowPopup(false);
    localStorage.setItem('salon_offer_dismissed', 'true');
  };

  return (
    <div className="relative">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <StyleBuilder />
        <BookingForm />
        <Contact />
      </main>

      <footer className="bg-luxury-black border-t border-white/5 py-12 md:py-20">
        <div className="container mx-auto px-6 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row items-center lg:justify-between gap-8 mb-12">
             <div className="flex flex-col items-center lg:items-start gap-4">
               <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                 <span className="font-serif text-black font-bold text-xl">J</span>
               </div>
               <p className="text-gray-400 max-w-sm">
                  {t('footer.p')}
               </p>
             </div>
             
             <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-xs md:text-sm uppercase tracking-widest font-bold text-gray-500">
               <a href="#about" className="hover:text-gold transition-colors">{t('nav.about')}</a>
               <a href="#services" className="hover:text-gold transition-colors">{t('nav.services')}</a>
               <a href="#gallery" className="hover:text-gold transition-colors">{t('nav.gallery')}</a>
               <a href="#booking" className="hover:text-gold transition-colors">{t('nav.booking')}</a>
               <a href="#contact" className="hover:text-gold transition-colors">{t('nav.contact')}</a>
             </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-[10px] md:text-xs">
              © {new Date().getFullYear()} Johana Hair Salon. {t('footer.rights')}
            </p>
            <div className="flex gap-4 text-gray-600 text-[10px] md:text-xs">
              <a href="#" className="hover:text-gold">{t('footer.privacy')}</a>
              <a href="#" className="hover:text-gold">{t('footer.terms')}</a>
            </div>
          </div>
        </div>
      </footer>

      <WhatsAppButton />

      {/* Offer Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          >
            <div className="bg-luxury-black border border-gold/50 rounded-3xl p-8 max-w-md w-full relative overflow-hidden shadow-2xl shadow-gold/20">
              {/* Background Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold/20 blur-[80px] rounded-full" />
              
              <button 
                onClick={dismissPopup}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-6 border border-gold/30">
                  <Gift size={32} />
                </div>
                <span className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-2">{t('popup.tag')}</span>
                <h3 className="font-serif text-3xl font-bold mb-4 italic">{t('popup.title')}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {t('popup.p')}
                </p>
                <a
                  href="#booking"
                  onClick={dismissPopup}
                  className="w-full bg-gold hover:bg-gold-light text-black py-4 rounded-xl font-bold transition-all shadow-lg shadow-gold/20 inline-block text-center"
                >
                  {t('popup.cta')}
                </a>
                <button
                   onClick={dismissPopup}
                   className="mt-4 text-gray-500 hover:text-gray-300 text-sm font-medium transition-colors"
                >
                  {t('popup.later')}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

