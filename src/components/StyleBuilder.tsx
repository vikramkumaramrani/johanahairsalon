import { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { Calculator, Sparkles, Check } from 'lucide-react';

const COLORS = [
  { name: 'One-step Color', price: 80 },
  { name: 'Two-step Color', price: 120 },
  { name: 'Balayage', price: 180 },
  { name: 'Glazed', price: 60 },
  { name: 'None', price: 0 },
];

const TREATMENTS = [
  { name: 'Keratin', price: 200 },
  { name: 'Deep Conditioner', price: 40 },
  { name: 'Hair Relaxant', price: 150 },
  { name: 'None', price: 0 },
];

export default function StyleBuilder() {
  const [selectedStyle, setSelectedStyle] = useState(SERVICES[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[4]);
  const [selectedTreatment, setSelectedTreatment] = useState(TREATMENTS[3]);

  const basePrice = 50; // Base salon fee or starting cut price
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
              <span className="text-gold font-medium tracking-widest uppercase mb-4 block">Interactive Tool</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Build Your <span className="text-gold italic">Signature Style</span></h2>
              <p className="text-gray-400 mb-10 leading-relaxed">
                Select your desired combinations to get an estimated price for your next transformation. Prices are estimates and may vary based on hair length and complexity.
              </p>

              <div className="space-y-8">
                {/* Style Selection */}
                <div>
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                    <Sparkles size={16} className="text-gold" /> Step 1: Base Service
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.slice(0, 4).map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedStyle(s)}
                        className={`px-4 py-2 rounded-full border text-sm transition-all ${
                          selectedStyle.id === s.id 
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
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                    <Sparkles size={16} className="text-gold" /> Step 2: Choose Color
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {COLORS.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c)}
                        className={`px-4 py-2 rounded-full border text-sm transition-all ${
                          selectedColor.name === c.name 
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
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                    <Sparkles size={16} className="text-gold" /> Step 3: Add Treatment
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {TREATMENTS.map((t) => (
                      <button
                        key={t.name}
                        onClick={() => setSelectedTreatment(t)}
                        className={`px-4 py-2 rounded-full border text-sm transition-all ${
                          selectedTreatment.name === t.name 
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
                className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
                <h3 className="font-serif text-2xl mb-2 italic text-gold">Your Estimate</h3>
                <div className="text-6xl md:text-8xl font-bold mb-6 text-white">${total}</div>
                
                <div className="space-y-3 mb-8 text-left max-w-xs mx-auto">
                  <div className="flex items-center justify-between text-gray-400 text-sm">
                    <span>Base Service</span>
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
                  Book This Combination <Check size={18} className="group-hover:scale-125 transition-transform" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
