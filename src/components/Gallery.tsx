import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../LanguageContext';

const IMAGES = [
  'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=801',
  'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=801',
  'https://images.unsplash.com/photo-1620331311520-246422ff83f9?auto=format&fit=crop&q=80&w=801',
  'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=801',
  'https://images.unsplash.com/photo-1522337660859-02f6ca25027a?auto=format&fit=crop&q=80&w=801',
  'https://images.unsplash.com/photo-1492162300535-32bd909ccf7a?auto=format&fit=crop&q=80&w=801',
];

export default function Gallery() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.2em] uppercase mb-4 block underline underline-offset-8 decoration-gold/30">{t('gallery.tag')}</span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold">{t('gallery.title1')} <span className="text-gold italic">{t('gallery.title2')}</span></h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-4">
          <AnimatePresence>
            {loading ? (
              // Skeleton Loader
              [...Array(6)].map((_, i) => (
                <div key={`skeleton-${i}`} className="aspect-square bg-white/5 rounded-2xl animate-pulse relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                   <div className="absolute inset-0 flex items-center justify-center text-white/10 text-xs uppercase tracking-widest font-bold">{t('gallery.loading')}</div>
                </div>
              ))
            ) : (
              IMAGES.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer border border-white/5"
                >
                  <img
                    src={img}
                    alt={`${t('gallery.style')} ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <span className="text-gold font-serif text-xl italic font-bold">{t('gallery.style')}</span>
                      <p className="text-white/80 text-xs uppercase tracking-widest mt-2 font-medium">{t('gallery.loc')}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
