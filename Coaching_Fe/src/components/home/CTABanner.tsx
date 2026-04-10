import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="bg-gradient-to-r from-accent to-orange-500 py-16">
      <div className="max-w-4xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-black mb-4">
          क्लास 11th का नया बैच शुरू हो रहा है!
        </h2>
        <p className="text-orange-100 text-lg mb-2 font-hindi">
          Physics & Math के लिए limited seats available हैं।
        </p>
        <div className="flex items-center justify-center gap-2 text-xl font-bold mb-8">
          <Calendar size={24} />
          दिनांक: 02 April 2026 (गुरुवार)
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/enroll"
            className="bg-white text-accent font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg text-lg"
          >
            अभी Seat Book करें
          </Link>
          <a
            href="tel:9934457741"
            className="flex items-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-lg"
          >
            <Phone size={20} />
            Call: 9934457741
          </a>
        </div>
      </div>
    </section>
  );
}
