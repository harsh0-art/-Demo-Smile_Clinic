import { Phone, MessageCircle, Smile } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-primary text-white">
            <Smile size={24} />
          </div>
          <div>
            <span className="font-display text-xl font-bold tracking-tight text-medical-secondary">SmileCare</span>
            <span className="ml-1 hidden text-xs font-medium text-medical-primary sm:inline">DENTAL CLINIC</span>
          </div>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#services" className="text-sm font-medium text-gray-600 transition-colors hover:text-medical-primary">Services</a>
          <a href="#about" className="text-sm font-medium text-gray-600 transition-colors hover:text-medical-primary">About</a>
          <a href="#testimonials" className="text-sm font-medium text-gray-600 transition-colors hover:text-medical-primary">Reviews</a>
          <a href="#contact" className="text-sm font-medium text-gray-600 transition-colors hover:text-medical-primary">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <a 
            href="tel:+919999999999" 
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-medical-primary transition-colors hover:bg-medical-primary hover:text-white sm:w-auto sm:px-4 sm:rounded-lg"
          >
            <Phone size={18} className="sm:mr-2" />
            <span className="hidden text-sm font-semibold sm:inline">Call Now</span>
          </a>
          <motion.a 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#contact" 
            className="hidden rounded-lg bg-medical-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition-all hover:bg-teal-700 md:block"
          >
            Book Appointment
          </motion.a>
        </div>
      </div>
    </nav>
  );
}
