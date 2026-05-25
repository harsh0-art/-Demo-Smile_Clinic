import { Smile, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-medical-secondary pt-20 pb-10 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-primary text-white">
                <Smile size={24} />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight">SmileCare</span>
            </div>
            <p className="mt-6 text-sm text-gray-400 leading-relaxed">
              Leading dental clinic in Surat providing expert healthcare. Dedicated to a cleaner, brighter, and healthier smile for every family.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-medical-primary hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-medical-primary hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-medical-primary hover:text-white transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold">Quick Links</h4>
            <ul className="mt-6 space-y-4 text-sm text-gray-400">
              <li><a href="#services" className="hover:text-medical-accent transition-colors">Our Services</a></li>
              <li><a href="#about" className="hover:text-medical-accent transition-colors">About Dr. Patel</a></li>
              <li><a href="#testimonials" className="hover:text-medical-accent transition-colors">Patient Reviews</a></li>
              <li><a href="#contact" className="hover:text-medical-accent transition-colors">Contact Us</a></li>
              <li><a href="#faq" className="hover:text-medical-accent transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold">Treatments</h4>
            <ul className="mt-6 space-y-4 text-sm text-gray-400">
              <li>Root Canal Therapy</li>
              <li>Orthodontic Braces</li>
              <li>Dental Implants</li>
              <li>Cosmetic Dentistry</li>
              <li>Pediatric Care</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold">Need Help?</h4>
            <p className="mt-6 text-sm text-gray-400">Have a dental emergency? Our team is ready to assist you anytime during working hours.</p>
            <a 
              href="https://api.whatsapp.com/send?phone=919998887776" 
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-medical-primary px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-all"
            >
              <MessageCircle size={18} />
              WhatsApp Now
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 text-xs text-gray-500 sm:flex-row">
          <p>© 2024 SmileCare Dental Clinic. All rights reserved.</p>
          <div className="flex gap-8">
            <p>Built for SmileCare - Surat</p>
            <p className="font-semibold text-gray-600">This demo content is sample content and should be reviewed by the clinic before launch.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
