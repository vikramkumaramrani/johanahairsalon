import { motion } from 'motion/react';
import { Award, Users, ShieldCheck, Sparkles } from 'lucide-react';

const STATS = [
  { icon: Users, label: 'Happy Clients', value: '5000+' },
  { icon: Award, label: 'Years Experience', value: '15+' },
  { icon: ShieldCheck, label: 'Quality Service', value: '100%' },
  { icon: Sparkles, label: 'Expert Stylists', value: '10+' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 blur-[120px] rounded-full translate-x-1/2 -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border-gold-subtle">
              <img
                src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800"
                alt="Johana Hair Salon Experience"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-8 -right-8 bg-gold p-8 rounded-xl shadow-2xl hidden lg:block">
              <span className="text-black font-serif text-4xl font-bold block">15+</span>
              <span className="text-black/80 font-medium text-sm">Years of Excellence</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-medium tracking-widest uppercase mb-4 block underline-offset-8 underline decoration-gold/30">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Crafting Confidence Through <span className="text-gold italic">Artistic Haircare</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              At Johana Hair Salon, we believe that your hair is your ultimate accessory. Founded in Atlanta, our salon has been a beacon of luxury and style for over 15 years. 
            </p>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Our professional team is dedicated to providing high-quality services using premium products like L'Oréal and Matrix. We don't just cut hair; we curate experiences that leave you feeling empowered and radiant.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {STATS.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 text-gold">
                    <stat.icon size={20} />
                    <span className="text-2xl font-bold text-white">{stat.value}</span>
                  </div>
                  <span className="text-gray-500 text-sm uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
