import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/types";

const fallbackTestimonials: Testimonial[] = [
  { id: 1, studentName: "Rahul Kumar", classYear: "Class 12th, 2025", score: "Physics: 95/100", content: "Subodh Sir की teaching style बहुत unique है। उन्होंने Physics को इतना आसान बना दिया कि मुझे board exam में 95 marks मिले।", rating: 5, displayOrder: 0, isFeatured: true },
  { id: 2, studentName: "Priya Singh", classYear: "Class 12th, 2025", score: "Math: 98/100", content: "PCC join करना मेरी life का best decision था। Sir हर concept को examples से समझाते हैं।", rating: 5, displayOrder: 1, isFeatured: true },
  { id: 3, studentName: "Amit Sharma", classYear: "Class 11th, 2025", score: "Both: 92%", content: "Doubt sessions बहुत helpful हैं। कोई भी question पूछो, Sir हमेशा ready रहते हैं।", rating: 5, displayOrder: 2, isFeatured: true },
  { id: 4, studentName: "Sneha Gupta", classYear: "Class 12th, 2024", score: "JEE Qualified", content: "PCC की foundation ने मुझे JEE qualify करने में help की।", rating: 5, displayOrder: 3, isFeatured: true },
];

export default function TestimonialsSection({ testimonials }: { testimonials?: Testimonial[] }) {
  const displayTestimonials = testimonials && testimonials.length > 0 ? testimonials : fallbackTestimonials;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold uppercase tracking-wider mb-2">Testimonials</p>
          <h2 className="section-title">Students की बात</h2>
          <p className="text-gray-500">हमारे students के results ही हमारी पहचान हैं।</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayTestimonials.map((t, i) => (
            <div key={t.id || i} className="card border border-gray-100 relative">
              <Quote size={32} className="text-primary/10 absolute top-4 right-4" />
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="text-gray-600 text-sm mb-4 italic font-hindi">"{t.content}"</p>
              <div className="border-t border-gray-100 pt-3">
                <p className="font-bold text-gray-800">{t.studentName}</p>
                <p className="text-xs text-gray-400">{t.classYear}</p>
                <p className="text-xs text-primary font-semibold mt-1">{t.score}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
