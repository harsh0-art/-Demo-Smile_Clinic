import { ShieldCheck, Sparkles, Smile, Clock, HeartPulse, Microscope } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: "Dental Checkup",
    desc: "Comprehensive examination of teeth, gums, and mouth to prevent issues early.",
    icon: ShieldCheck,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Root Canal",
    desc: "Painless treatment for infected tooth pulp to save your natural teeth.",
    icon: HeartPulse,
    color: "bg-red-50 text-red-600"
  },
  {
    title: "Dental Braces",
    desc: "Straighten your smile with modern metallic, ceramic, or invisible braces.",
    icon: Sparkles,
    color: "bg-teal-50 text-teal-600"
  },
  {
    title: "Teeth Whitening",
    desc: "Professional cleaning and brightening for a dazzling, confident smile.",
    icon: Smile,
    color: "bg-yellow-50 text-yellow-600"
  },
  {
    title: "Dental Implants",
    desc: "Permanent and natural-looking replacement for missing teeth.",
    icon: Microscope,
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Emergency Care",
    desc: "Pain relief and urgent dental treatment when you need it the most.",
    icon: Clock,
    color: "bg-orange-50 text-orange-600"
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-medical-primary">Our Expertise</h2>
          <p className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-medical-secondary sm:text-4xl">
            Comprehensive Care for Your <span className="text-medical-primary">Brightest Smile</span>
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${service.color}`}>
                <service.icon size={28} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-medical-secondary">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {service.desc}
              </p>
              <div className="mt-8">
                <a href="#contact" className="inline-flex items-center text-sm font-bold text-medical-primary hover:underline">
                  Enquire Now
                  <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
              {/* Subtle accent line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-medical-primary transition-all duration-300 group-hover:w-full"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
