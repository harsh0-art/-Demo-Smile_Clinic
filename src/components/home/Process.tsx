import { motion } from 'motion/react';

const steps = [
  {
    num: "01",
    title: "Book Appointment",
    desc: "Call or WhatsApp us to find a slot that fits your schedule."
  },
  {
    num: "02",
    title: "Consultation",
    desc: "A thorough checkup with Dr. Patel to discuss your dental health."
  },
  {
    num: "03",
    title: "Treatment Plan",
    desc: "Personalized options provided with clear timelines and costs."
  },
  {
    num: "04",
    title: "After-Care & Routine",
    desc: "Standard follow-up care to ensure long-lasting results."
  }
];

export default function Process() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-medical-primary">Patient Journey</h2>
          <p className="mt-4 text-3xl font-bold tracking-tight text-medical-secondary sm:text-4xl">
            Simple steps to a <span className="text-medical-primary">Healthy Smile</span>
          </p>
        </div>

        <div className="relative grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connector lines (Desktop) */}
          <div className="absolute left-0 top-1/2 -z-10 hidden h-px w-full bg-gray-100 lg:block"></div>
          
          {steps.map((step, idx) => (
            <div key={step.num} className="group relative">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-2xl font-black text-medical-primary shadow-xl ring-1 ring-gray-100 transition-all group-hover:scale-110 group-hover:bg-medical-primary group-hover:text-white">
                {step.num}
              </div>
              <h3 className="mb-3 text-xl font-bold text-medical-secondary">{step.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
