import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Clock } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const businessHours = t('hoursData') as any[];

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-widest uppercase mb-4 block underline underline-offset-8 decoration-gold/20">{t('contact.tag')}</span>
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 italic">{t('contact.title')}</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0 border border-gold/20">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 uppercase tracking-wide">{t('contact.location')}</h4>
                  <p className="text-gray-400">{t('contact.address')}</p>
                  <p className="text-gray-400 text-sm">{t('contact.addressSub')}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0 border border-gold/20">
                  <Clock size={24} />
                </div>
                <div className="w-full">
                  <h4 className="font-bold text-lg mb-4 uppercase tracking-wide">{t('contact.hours')}</h4>
                  <div className="grid grid-cols-1 gap-y-2">
                    {businessHours.map((item) => (
                      <div key={item.day} className="flex justify-between border-b border-white/5 pb-1 max-w-sm">
                        <span className="text-gray-300 text-sm font-medium">{item.day}:</span>
                        <span className={`text-sm ${item.hours === 'Closed' || item.hours === 'Cerrado' ? 'text-red-500 font-bold' : 'text-gold'}`}>{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0 border border-gold/20">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 uppercase tracking-wide">{t('contact.support')}</h4>
                  <p className="text-gray-400">info@johanahair.com</p>
                  <p className="text-gray-400">support@johanahair.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
               <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
                <span className="sr-only">Instagram</span>
                <Instagram size={20} />
               </a>
               <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
                <span className="sr-only">Facebook</span>
                <Facebook size={20} />
               </a>
            </div>
          </motion.div>

          {/* Contact Form & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-luxury-black p-8 rounded-3xl border border-white/5">
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder={t('contact.form.name')}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-gold focus:outline-none"
                />
                <input
                   type="email"
                   placeholder={t('contact.form.email')}
                   className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-gold focus:outline-none"
                />
                <textarea
                  placeholder={t('contact.form.msg')}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-light text-black py-4 rounded-xl font-bold transition-all shadow-lg shadow-gold/20 flex items-center justify-center gap-2"
                >
                  {t('contact.form.submit')} <Send size={18} />
                </button>
              </form>
            </div>

            <div className="h-[300px] rounded-3xl overflow-hidden grayscale brightness-75 border border-white/10 hover:grayscale-0 transition-all duration-700">
               <iframe
                title="Salon Location"
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0 }}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106124.97022097003!2d-84.453308!3d33.748995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5045d6993098d%3A0x66fede2f990b630b!2sAtlanta%2C%20GA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
