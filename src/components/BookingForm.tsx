import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, CheckCircle, ChevronDown, Scissors } from 'lucide-react';
import { SERVICES } from '../constants';

const TIME_SLOTS = [
  '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceId: '',
    date: '',
    time: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      
      // Store in localStorage
      const bookings = JSON.parse(localStorage.getItem('salon_bookings') || '[]');
      bookings.push({ ...formData, id: Date.now(), createdAt: new Date().toISOString() });
      localStorage.setItem('salon_bookings', JSON.stringify(bookings));
      
      // Reset form after delay
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', email: '', serviceId: '', date: '', time: '' });
      }, 5000);
    }, 1500);
  };

  return (
    <section id="booking" className="py-24 bg-luxury-black">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 bg-black border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            {/* Info Panel */}
            <div className="p-10 lg:p-16 bg-gradient-to-br from-gold/10 via-black to-black flex flex-col justify-between">
              <div>
                <span className="text-gold font-medium tracking-widest uppercase mb-4 block">Reservation</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Schedule Your <br /><span className="text-gold italic">Transformation</span></h2>
                <p className="text-gray-400 mb-8">
                  Secure your spot at Johana Hair Salon. Our team is ready to provide you with a world-class experience.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      <Phone size={18} />
                    </div>
                    <span>(XXX) XXX-XXXX</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      <Mail size={18} />
                    </div>
                    <span>bookings@johanahair.com</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-white/10">
                <h4 className="font-bold text-gold uppercase text-xs tracking-[0.2em] mb-4">Location</h4>
                <p className="text-gray-300">Atlanta, Georgia</p>
              </div>
            </div>

            {/* Form Panel */}
            <div className="p-10 lg:p-16 relative">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mb-6 shadow-glow">
                      <CheckCircle className="text-black w-10 h-10" />
                    </div>
                    <h3 className="font-serif text-4xl font-bold mb-4">Appointment Requested!</h3>
                    <p className="text-gray-400">
                      Thank you, {formData.name}. We'll contact you shortly to confirm your booking for {formData.date} at {formData.time}.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                        <input
                          required
                          type="text"
                          placeholder="Your Name"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:border-gold focus:outline-none transition-all"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                          <input
                            required
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:border-gold focus:outline-none transition-all"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          />
                        </div>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                          <input
                            required
                            type="email"
                            placeholder="Email Address"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:border-gold focus:outline-none transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50 z-10 pointer-events-none">
                          <Scissors size={18} />
                        </div>
                        <select
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:border-gold focus:outline-none transition-all appearance-none relative"
                          value={formData.serviceId}
                          onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                        >
                          <option value="" disabled className="bg-black">Select Service</option>
                          {SERVICES.map(s => (
                            <option key={s.id} value={s.id} className="bg-black">{s.name}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gold/50 pointer-events-none" size={18} />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                          <input
                            required
                            type="date"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:border-gold focus:outline-none transition-all text-white inverted-calendar-icon"
                            min={new Date().toISOString().split('T')[0]}
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          />
                        </div>
                        <div className="relative group">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50 z-10 pointer-events-none" size={18} />
                          <select
                            required
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:border-gold focus:outline-none transition-all appearance-none relative"
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          >
                            <option value="" disabled className="bg-black">Select Time</option>
                            {TIME_SLOTS.map(t => (
                              <option key={t} value={t} className="bg-black">{t}</option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gold/50 pointer-events-none" size={18} />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gold hover:bg-gold-light text-black py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-gold/20 disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Confirm Appointment'
                      )}
                    </button>
                    
                    <p className="text-center text-gray-500 text-xs mt-4">
                      * We will reach out to you via phone or email within 24 hours to confirm your final booking details.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
