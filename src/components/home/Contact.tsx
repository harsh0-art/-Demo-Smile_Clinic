import { MapPin, Phone, MessageCircle, Clock, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-medical-primary">Contact Us</h2>
            <p className="mt-4 text-4xl font-bold tracking-tight text-medical-secondary sm:text-5xl">
              Get in Touch for <span className="text-medical-primary">Expert Care</span>
            </p>
            <p className="mt-6 text-lg text-gray-600">
              Have questions or ready to book your visit? Reach out via any channel or fill the form for a callback.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-medical-primary shadow-sm ring-1 ring-gray-100">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">Our Clinic</h4>
                  <p className="mt-1 text-gray-500">Shop 102, Royal Plaza, Near Adajan Circle, Adajan, Surat, Gujarat 395009</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-medical-primary shadow-sm ring-1 ring-gray-100">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">Call Support</h4>
                  <p className="mt-1 text-gray-500 font-medium">+91 99988 87776</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#25D366] shadow-sm ring-1 ring-gray-100">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">WhatsApp</h4>
                  <p className="mt-1 text-gray-500 font-medium">Click to chat: <a href="https://api.whatsapp.com/send?phone=919998887776" target="_blank" rel="noreferrer" className="text-medical-primary hover:underline">Chat Now</a></p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-orange-500 shadow-sm ring-1 ring-gray-100">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">Working Hours</h4>
                  <p className="mt-1 text-gray-500">Mon - Sat: 10:00 AM - 08:00 PM</p>
                  <p className="text-xs text-orange-600 font-semibold mt-1">Sun: Closed (Emergency only)</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 overflow-hidden rounded-3xl bg-gray-200 aspect-[16/6] relative group cursor-pointer">
               <div className="absolute inset-0 flex items-center justify-center bg-gray-800/20 group-hover:bg-gray-800/10 transition-colors">
                  <p className="bg-white/90 px-4 py-2 rounded-lg text-sm font-bold text-gray-700 shadow-xl">Google Maps Placeholder</p>
               </div>
               <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" alt="Map Location" className="w-full h-full object-cover" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[2.5rem] bg-white p-8 shadow-2xl shadow-gray-200/50 md:p-12"
          >
            <h3 className="text-2xl font-bold text-medical-secondary">Book an Appointment</h3>
            <p className="mt-2 text-gray-500">We'll confirm your slot via call or message.</p>

            <form className="mt-10 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-gray-700">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe" 
                    className="mt-2 w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm transition-all focus:border-medical-primary focus:bg-white focus:ring-4 focus:ring-medical-primary/5 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="+91 00000 00000" 
                    className="mt-2 w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm transition-all focus:border-medical-primary focus:bg-white focus:ring-4 focus:ring-medical-primary/5 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700">Purpose of Visit</label>
                <select required className="mt-2 w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm transition-all focus:border-medical-primary focus:bg-white focus:ring-4 focus:ring-medical-primary/5 outline-none">
                  <option value="">Select a service</option>
                  <option value="checkup">General Checkup</option>
                  <option value="root-canal">Root Canal</option>
                  <option value="braces">Braces / Aligners</option>
                  <option value="implants">Dental Implants</option>
                  <option value="whitening">Teeth Whitening</option>
                  <option value="emergency">Emergency Pain relief</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700">Additional Notes (Optional)</label>
                <textarea 
                  rows={4}
                  placeholder="Share any specific concerns..." 
                  className="mt-2 w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm transition-all focus:border-medical-primary focus:bg-white focus:ring-4 focus:ring-medical-primary/5 outline-none"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="flex w-full items-center justify-center rounded-xl bg-medical-primary py-4 text-base font-bold text-white shadow-xl shadow-teal-700/20 transition-all hover:bg-teal-700"
              >
                Send Request
                <Send size={18} className="ml-2" />
              </button>
            </form>
            
            <p className="mt-6 text-center text-xs text-gray-400">
              * By submitting this form, you agree to receive a callback/message from SmileCare regarding your appointment.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
