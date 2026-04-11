import { Star, Quote, User } from "lucide-react";
import { Testimonial } from "@/types";

const fallbackTestimonials: Testimonial[] = [
  { id: 1, studentName: "Rahul Kumar", classYear: "Class 12th, 2025", physicsScore: "95/100", mathScore: "98/100", totalScore: "96.5%", content: "Subodh Srivastava Sir की teaching style बहुत unique है। उन्होंने Physics को इतना आसान बना दिया कि मुझे board exam में 95 marks मिले।", rating: 5, displayOrder: 0, isFeatured: true, imageUrl: "" },
  { id: 2, studentName: "Priya Singh", classYear: "Class 12th, 2025", physicsScore: "92/100", mathScore: "99/100", totalScore: "95.5%", content: "Premier Coaching Centre join करना मेरी life का best decision था। Sir हर concept को examples से समझाते हैं।", rating: 5, displayOrder: 1, isFeatured: true, imageUrl: "" },
  { id: 3, studentName: "Amit Sharma", classYear: "Class 10th, 2025", totalScore: "94%", content: "Physics aur Math के concepts ab ekdum clear hain. Subodh Sir ki classes best hoti hain.", rating: 5, displayOrder: 2, isFeatured: true, imageUrl: "" },
  { id: 4, studentName: "Sneha Gupta", classYear: "Class 10th, 2024", totalScore: "92%", content: "PCC ki foundation ne mujhe base strong karne me help ki.", rating: 5, displayOrder: 3, isFeatured: true, imageUrl: "" },
];

export default function TestimonialsSection({ testimonials }: { testimonials?: Testimonial[] }) {
  const displayTestimonials = testimonials && testimonials.length > 0 
    ? testimonials.filter(t => t.isFeatured).sort((a, b) => a.displayOrder - b.displayOrder)
    : fallbackTestimonials;

  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "";

  // Group by Class
  const classGroups = ["Class 12th", "Class 10th", "JEE/NEET"];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Decorative elements */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold/5 rounded-full blur-3xl" />

        <div className="text-center mb-16 relative">
          <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-3">Wall of Fame</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">हमारे Toppers</h2>
          <div className="w-20 h-1.5 bg-gold mx-auto rounded-full mb-6" />
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">हमारे students के results ही हमारी मेहनत और लगन की पहचान हैं।</p>
        </div>

        {classGroups.map((className) => {
          const groupResults = displayTestimonials.filter(t => t.classYear.includes(className));
          if (groupResults.length === 0) return null;

          return (
            <div key={className} className="mb-20 last:mb-0">
              <div className="flex items-center gap-4 mb-10">
                <h3 className="text-2xl font-black text-primary px-6 py-2 bg-primary/5 rounded-2xl border border-primary/10 shadow-sm">{className} Results</h3>
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {groupResults.map((t, i) => (
                  <div key={t.id || i} className="group bg-white rounded-[2rem] p-8 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-gray-100 flex flex-col h-full relative">
                    <Quote size={40} className="text-primary/5 absolute top-6 right-8 group-hover:text-primary/10 transition-colors" />
                    
                    <div className="flex gap-0.5 mb-6">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={14} className={`${j < t.rating ? "text-gold fill-gold" : "text-gray-200"} transition-colors`} />
                      ))}
                    </div>

                    <div className="flex-1 mb-8">
                      <p className="text-gray-600 leading-relaxed font-medium italic font-hindi relative z-10">
                        "{t.content}"
                      </p>
                    </div>

                    <div className="flex items-center gap-4 pt-6 border-t border-gray-50">
                      <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center overflow-hidden border-2 border-white shadow-md group-hover:scale-110 transition-transform duration-500">
                        {t.imageUrl ? (
                          <img src={t.imageUrl.startsWith('http') ? t.imageUrl : `${baseUrl}${t.imageUrl}`} alt={t.studentName} className="w-full h-full object-cover" />
                        ) : (
                          <User size={24} className="text-primary/20" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-black text-gray-900 leading-tight truncate">{t.studentName}</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{t.classYear.split(',')[1]?.trim() || t.classYear}</p>
                        <div className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-lg inline-block">
                          {t.totalScore || t.physicsScore || t.mathScore}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
