import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const reasons = [
  {
    title: "100% Hygienic Clinic",
    desc: "We follow international sterilization protocols and use disposable components where possible."
  },
  {
    title: "Modern Equipment",
    desc: "Digital X-rays, painless lasers, and advanced dental tools for precise diagnostic and treatment."
  },
  {
    title: "Gentle & Painless",
    desc: "Special focus on patient comfort with sedation options and needle-free anesthesia where applicable."
  },
  {
    title: "Transparent Pricing",
    desc: "No hidden costs. We provide a full treatment plan with costs before we start any procedure."
  },
  {
    title: "Family Friendly",
    desc: "A warm environment designed for all ages, including specialized pediatric dental care for kids."
  },
  {
    title: "Emergency Support",
    desc: "Immediate attention and relief for dental traumas, severe pain, or broken teeth."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="bg-medical-secondary py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-medical-accent">Why SmileCare?</h2>
            <p className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Excellence in <span className="text-medical-accent">Modern Dentistry</span>
            </p>
            <p className="mt-8 text-lg leading-relaxed text-gray-400">
              We understand that visiting a dentist can be stressful. Our clinic is designed to be a calm space where you can get the best care without any anxiety.
            </p>

            <div className="mt-12 space-y-8">
              {reasons.slice(0, 3).map((reason, idx) => (
                <div key={reason.title} className="flex gap-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-medical-accent/20 text-medical-accent">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{reason.title}</h3>
                    <p className="mt-1 text-gray-400">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white/5 p-8 backdrop-blur-sm border border-white/10"
              >
                <div className="mb-4 h-1 w-12 bg-medical-accent"></div>
                <h3 className="text-xl font-bold">{reasons[3].title}</h3>
                <p className="mt-2 text-sm text-gray-400">{reasons[3].desc}</p>
              </motion.div>
              <div className="aspect-[4/3] overflow-hidden rounded-3xl">
                <img 
                  src="/src/assets/images/dental_tech_tools_1778999599734.png" 
                  alt="Modern Dental Equipment" 
                  className="h-full w-full object-cover opacity-80"
                />
              </div>
            </div>
            <div className="flex flex-col gap-6 pt-12 lg:pt-24">
               <motion.div 
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white/5 p-8 backdrop-blur-sm border border-white/10"
              >
                <div className="mb-4 h-1 w-12 bg-medical-accent"></div>
                <h3 className="text-xl font-bold">{reasons[4].title}</h3>
                <p className="mt-2 text-sm text-gray-400">{reasons[4].desc}</p>
              </motion.div>
               <motion.div 
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white/5 p-8 backdrop-blur-sm border border-white/10"
              >
                <div className="mb-4 h-1 w-12 bg-medical-accent"></div>
                <h3 className="text-xl font-bold">{reasons[5].title}</h3>
                <p className="mt-2 text-sm text-gray-400">{reasons[5].desc}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
