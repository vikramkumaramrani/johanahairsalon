import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  
  return (
    <section id="home" className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=2000")',
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-medium tracking-[0.3em] uppercase mb-4 block">
              {t('hero.welcome')}
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl font-bold leading-tight mb-6">
              {t('hero.title1')} <span className="text-gold italic">{t('hero.title2')}</span>,<br />
              {t('hero.title3')} <span className="text-gold italic">{t('hero.title4')}</span>
            </h1>
            <p className="text-gray-300 text-base md:text-2xl mb-10 max-w-xl font-light leading-relaxed">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#booking"
                className="group bg-gold hover:bg-gold-light text-black px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105"
              >
                {t('hero.ctaBook')}
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="bg-transparent border border-white/30 hover:border-gold hover:text-gold px-8 py-4 rounded-full font-bold text-center transition-all"
              >
                {t('hero.ctaExplore')}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/60"
      >
        <span className="text-[10px] uppercase tracking-widest">{t('hero.scroll')}</span>
        <div className="w-px h-12 bg-gold/30" />
      </motion.div>
    </section>
  );
}
