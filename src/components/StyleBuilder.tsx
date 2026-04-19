import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator, Sparkles, Check } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function StyleBuilder() {
  const { t } = useLanguage();
  
  const servicesData = t('servicesData') as any[];
  const colorsData = t('builderData.colors') as any[];
  const treatmentsData = t('builderData.treatments') as any[];

  const [selectedStyleIndex, setSelectedStyleIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(4);
  const [selectedTreatmentIndex, setSelectedTreatmentIndex] = useState(3);

  const selectedStyle = servicesData[selectedStyleIndex] || servicesData[0];
  const selectedColor = colorsData[selectedColorIndex] || colorsData[4];
  const selectedTreatment = treatmentsData[selectedTreatmentIndex] || treatmentsData[3];

  const basePrice = 50; 
  const total = basePrice + selectedColor.price + selectedTreatment.price;

  return (
    <section className="py-24 bg-luxury-black relative">
       <div className="container mx-auto px-6">
        <div className="bg-black border border-gold/20 rounded-[40px] p-8 md:p-16 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <Calculator size={300} className="text-gold" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <span className="text-gold font-medium tracking-widest uppercase mb-4 block underline underline-offset-8 decoration-gold/20">{t('builder.tag')}</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 md:mb-8 text-center lg:text-left">{t('builder.title1')} <span className="text-gold italic">{t('builder.title2')}</span></h2>
              <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed text-center lg:text-left">
                {t('builder.p')}
              </p>

              <div className="space-y-8">
                {/* Style Selection */}
                <div>
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs md:text-sm flex items-center justify-center lg:justify-start gap-2">
                    <Sparkles size={16} className="text-gold" /> {t('builder.step1')}
                  </h4>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                    {servicesData.slice(0, 4).map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedStyleIndex(idx)}
                        className={`px-3 py-2 md:px-4 md:py-2 rounded-full border text-xs md:text-sm transition-all ${
                          selectedStyleIndex === idx 
                            ? 'bg-gold border-gold text-black font-bold' 
                            : 'border-white/10 text-gray-400 hover:border-gold/50'
                        }`}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div>
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs md:text-sm flex items-center justify-center lg:justify-start gap-2">
                    <Sparkles size={16} className="text-gold" /> {t('builder.step2')}
                  </h4>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                    {colorsData.map((c, idx) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColorIndex(idx)}
                        className={`px-3 py-2 md:px-4 md:py-2 rounded-full border text-xs md:text-sm transition-all ${
                          selectedColorIndex === idx 
                            ? 'bg-gold border-gold text-black font-bold' 
                            : 'border-white/10 text-gray-400 hover:border-gold/50'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Treatment Selection */}
                <div>
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs md:text-sm flex items-center justify-center lg:justify-start gap-2">
                    <Sparkles size={16} className="text-gold" /> {t('builder.step3')}
                  </h4>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                    {treatmentsData.map((t, idx) => (
                      <button
                        key={t.name}
                        onClick={() => setSelectedTreatmentIndex(idx)}
                        className={`px-3 py-2 md:px-4 md:py-2 rounded-full border text-xs md:text-sm transition-all ${
                          selectedTreatmentIndex === idx 
                            ? 'bg-gold border-gold text-black font-bold' 
                            : 'border-white/10 text-gray-400 hover:border-gold/50'
                        }`}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <motion.div 
                key={total}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 text-center relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
                <h3 className="font-serif text-xl md:text-2xl mb-2 italic text-gold">{t('builder.estimate')}</h3>
                <div className="text-5xl md:text-8xl font-bold mb-6 text-white">${total}</div>
                
                <div className="space-y-3 mb-8 text-left max-w-xs mx-auto">
                  <div className="flex items-center justify-between text-gray-400 text-sm">
                    <span className="capitalize">{t('builder.base')}</span>
                    <span>${basePrice}</span>
                  </div>
                  {selectedColor.price > 0 && (
                    <div className="flex items-center justify-between text-gray-400 text-sm">
                      <span>{selectedColor.name}</span>
                      <span>+${selectedColor.price}</span>
                    </div>
                  )}
                  {selectedTreatment.price > 0 && (
                    <div className="flex items-center justify-between text-gray-400 text-sm">
                      <span>{selectedTreatment.name}</span>
                      <span>+${selectedTreatment.price}</span>
                    </div>
                  )}
                </div>

                <a
                  href="#booking"
                  className="w-full bg-gold hover:bg-gold-light text-black py-4 rounded-xl font-bold transition-all shadow-lg shadow-gold/20 flex items-center justify-center gap-2 group"
                >
                  {t('builder.cta')} <Check size={18} className="group-hover:scale-125 transition-transform" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
