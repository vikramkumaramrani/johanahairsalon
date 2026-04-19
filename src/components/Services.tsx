import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { Scissors } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-[0.2em] uppercase mb-4 block">Exquisite Services</span>
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">Our Specializations</h2>
            <div className="w-20 h-1 bg-gold mx-auto mb-6" />
            <p className="text-gray-400">
              From precision cuts to revolutionary color techniques, our menu is designed to cater to your specific hair needs.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-luxury-black border border-white/5 rounded-2xl overflow-hidden hover:border-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/10"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-3 group-hover:text-gold transition-colors">{service.name}</h3>
                <p className="text-gray-500 mb-6 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  {service.price && <span className="text-gold font-bold">Starts from {service.price}</span>}
                  <a
                    href="#booking"
                    className="flex items-center gap-2 text-white font-bold text-sm hover:text-gold transition-colors ml-auto"
                  >
                    BOOK NOW <Scissors size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
