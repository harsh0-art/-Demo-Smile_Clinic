import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pb-20 pt-16 lg:pt-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-sm font-semibold text-medical-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-medical-primary"></span>
              </span>
              Top Rated Dental Clinic in Surat
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-medical-secondary sm:text-6xl lg:text-7xl">
              Trusted Dental Care for <span className="text-medical-primary">Your Family</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-600">
              Experience painless dentistry with state-of-the-art technology. From routine checkups to specialized implants, we ensure your comfort and care.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="flex items-center justify-center rounded-xl bg-medical-primary px-8 py-4 text-base font-bold text-white shadow-xl shadow-teal-700/20 transition-all hover:bg-teal-700 sm:w-auto"
              >
                Book Appointment
                <ArrowRight size={20} className="ml-2" />
              </motion.a>
              <a
                href="https://api.whatsapp.com/send?phone=919998887776"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-8 py-4 text-base font-bold text-gray-700 transition-all hover:bg-gray-50 sm:w-auto"
              >
                <MessageCircle size={20} className="text-[#25D366]" />
                WhatsApp Consultation
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-8 border-t border-gray-100 pt-8">
              <div>
                <p className="text-2xl font-bold text-medical-secondary">15+</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Years Experience</p>
              </div>
              <div className="h-8 w-px bg-gray-100"></div>
              <div>
                <p className="text-2xl font-bold text-medical-secondary">10k+</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Happy Patients</p>
              </div>
              <div className="h-8 w-px bg-gray-100"></div>
              <div>
                <p className="text-2xl font-bold text-medical-secondary">4.9/5</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Google Rating</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl sm:aspect-[3/2] lg:aspect-square">
              <img 
                src="/src/assets/images/hero_dental_clinic_1778999565615.png" 
                alt="SmileCare Modern Dental Clinic" 
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Floating Card */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-6 shadow-2xl lg:block"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-medical-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500">Emergency Care</p>
                  <p className="text-lg font-bold text-medical-secondary">24/7 Available</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute right-0 top-0 -z-10 h-full w-1/3 bg-teal-50/50 [clip-path:polygon(100%_0,0_0,100%_100%)]"></div>
    </section>
  );
}
