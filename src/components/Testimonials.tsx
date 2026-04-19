import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Testimonials() {
  const { t } = useLanguage();
  const testimonials = t('testimonialsData') as any[];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative quotes background */}
      <Quote className="absolute top-10 left-10 w-64 h-64 text-gold/5 -rotate-12 pointer-events-none" />
      <Quote className="absolute bottom-10 right-10 w-64 h-64 text-gold/5 rotate-12 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 underline underline-offset-8 decoration-gold/20">
          <span className="text-gold font-medium tracking-widest uppercase mb-4 block">{t('testimonials.tag')}</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">{t('testimonials.title')}</h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-black border border-white/5 p-8 md:p-16 rounded-[40px] text-center shadow-2xl"
            >
              <div className="flex justify-center gap-1 mb-8">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-gold text-gold" />
                ))}
              </div>
              
              <Quote className="mx-auto w-12 h-12 text-gold/30 mb-8" />
              
              <p className="font-serif text-2xl md:text-3xl italic leading-relaxed text-gray-200 mb-10">
                "{testimonials[current].review}"
              </p>
              
              <div className="h-px w-20 bg-gold/30 mx-auto mb-8" />
              
              <h4 className="font-bold text-xl uppercase tracking-widest text-gold">
                {testimonials[current].name}
              </h4>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-12">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${current === i ? 'bg-gold w-8' : 'bg-white/20'}`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
