import { Award, GraduationCap, Calendar, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutDoctor() {
  return (
    <section id="about" className="overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-gray-100 shadow-2xl">
              <img 
                src="/src/assets/images/doctor_portrait_1778999582440.png" 
                alt="Dr. Harshvardhan Patel" 
                className="h-full w-full object-cover"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -right-6 bottom-12 rounded-3xl bg-medical-secondary p-8 text-white shadow-2xl">
              <p className="text-4xl font-bold">15+</p>
              <p className="text-sm font-medium opacity-80">Years of Clinical Experience</p>
            </div>
          </motion.div>

          <div>
            <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-medical-primary">Meet Your Doctor</h2>
            <p className="mt-4 text-4xl font-bold tracking-tight text-medical-secondary sm:text-5xl">
              Expert Hands, <span className="text-medical-primary">Gentle Care</span>
            </p>
            <p className="mt-8 text-lg leading-relaxed text-gray-600">
              Dr. Harshvardhan Patel (MDS) has been dedicated to improving smiles in Surat for over 15 years. His approach combines clinical precision with a compassionate touch, ensuring every patient feels at ease.
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-medical-primary">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">Qualification</h4>
                  <p className="text-sm text-gray-500">MDS in Orthodontics & Dental Surgery</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-medical-primary">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">Specialization</h4>
                  <p className="text-sm text-gray-500">Advanced Implantology & Cosmetic Dentistry</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-medical-primary">
                  <Calendar size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">Availability</h4>
                  <p className="text-sm text-gray-500">Mon - Sat: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-medical-primary">
                  <Users size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">Patients Served</h4>
                  <p className="text-sm text-gray-500">Trusted by over 10,000+ happy families</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-sm font-bold italic text-gray-400">
                "Our mission is to help you achieve the best oral health through personalized and ethical treatments."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
