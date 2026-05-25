import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Local Business Owner",
    content: "The treatment was completely painless. Dr. Patel explained everything clearly before starting the root canal. Highly recommended for anyone in Surat.",
    rating: 5
  },
  {
    name: "Priya Mehta",
    role: "Teacher",
    content: "Very hygienic clinic. The staff is professional and gentle. I brought my 6-year-old son for his first checkup and he was very comfortable.",
    rating: 5
  },
  {
    name: "Amit Desai",
    role: "Software Engineer",
    content: "Great experience with dental implants. The clinic has the latest equipment and the results look very natural. Pricing was also transparent.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-medical-primary">Patient Reviews</h2>
          <p className="mt-4 text-3xl font-bold tracking-tight text-medical-secondary sm:text-4xl">
            What <span className="text-medical-primary">Our Patients Say</span>
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex flex-col justify-between rounded-3xl bg-white p-8 shadow-sm"
            >
              <div className="absolute -top-4 right-8 flex h-10 w-10 items-center justify-center rounded-xl bg-medical-primary text-white shadow-lg">
                <Quote size={20} />
              </div>
              
              <div>
                <div className="mb-4 flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg italic leading-relaxed text-gray-600">
                  "{review.content}"
                </p>
              </div>
              
              <div className="mt-8 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-medical-primary/10 flex items-center justify-center font-bold text-medical-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-medical-secondary">{review.name}</h4>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
