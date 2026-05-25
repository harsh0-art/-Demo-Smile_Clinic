import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    q: "What is your consultation fee?",
    a: "Our standard consultation fee starts from ₹300, which includes a comprehensive oral checkup and a treatment recommendation."
  },
  {
    q: "Do dental treatments hurt?",
    a: "We prioritize painless dentistry. For procedures like root canals or extractions, we use high-quality local anesthesia to ensure you don't feel any pain during the treatment."
  },
  {
    q: "How can I book an appointment?",
    a: "You can call us directly, send a WhatsApp message, or fill out the appointment form on this website. We usually confirm bookings within 30 minutes during clinic hours."
  },
  {
    q: "Do you handle dental emergencies?",
    a: "Yes, we prioritize emergency cases such as severe toothaches, broken teeth, or dental accidents. Please call us immediately if you have an emergency."
  },
  {
    q: "What are the clinic timings?",
    a: "We are open from Monday to Saturday, 10:00 AM to 8:00 PM. Sunday is strictly by prior appointment for emergencies only."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-medical-primary">Common Questions</h2>
          <p className="mt-4 text-3xl font-bold tracking-tight text-medical-secondary sm:text-4xl">
            Frequently Asked <span className="text-medical-primary">Questions</span>
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`overflow-hidden rounded-2xl border transition-all ${openIdx === idx ? 'border-medical-primary/30 bg-teal-50/20' : 'border-gray-100 bg-white'}`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-bold text-medical-secondary">{faq.q}</span>
                {openIdx === idx ? <ChevronUp className="text-medical-primary" /> : <ChevronDown className="text-gray-400" />}
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
