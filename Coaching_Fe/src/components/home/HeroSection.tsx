import Link from "next/link";
import { Phone, Star, Users, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-primary via-primary-light to-blue-700 text-white min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div>
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star size={14} className="text-gold fill-gold" />
            नया बैच शुरू हो रहा है - 02/04/2026
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4">
            <span className="text-gold">PCC</span> - Subodh Sir
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-blue-100 mb-6">
            Class 11th Physics & Math के लिए<br />
            <span className="text-gold">सर्वश्रेष्ठ कोचिंग</span>
          </h2>
          <p className="text-blue-100 text-lg mb-8 font-hindi">
            प्रत्येक वर्ष की तरह इस वर्ष भी Ramnagar क्षेत्र में सफलता का परचम लहराने के बाद,
            चलो साथ मिलकर सफलता के नए <strong className="text-gold">mile stone</strong> स्थापित करें!
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <Link href="/enroll" className="btn-accent text-lg px-8 py-4 rounded-xl font-bold shadow-xl">
              अभी Enroll करें
            </Link>
            <a
              href="tel:9934457741"
              className="flex items-center gap-2 bg-white/20 backdrop-blur border border-white/30 text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/30 transition-all"
            >
              <Phone size={20} />
              9934457741
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8">
            <div className="text-center">
              <p className="text-3xl font-black text-gold">500+</p>
              <p className="text-blue-200 text-sm">Students</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-black text-gold">10+</p>
              <p className="text-blue-200 text-sm">Years Exp.</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-black text-gold">95%</p>
              <p className="text-blue-200 text-sm">Success Rate</p>
            </div>
          </div>
        </div>

        {/* Right - Feature Cards */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: <Users size={28} />, title: "Small Batches", desc: "Personal attention to every student" },
            { icon: <Award size={28} />, title: "Expert Faculty", desc: "Subodh Sir with 10+ years experience" },
            { icon: <Star size={28} />, title: "Proven Results", desc: "Top results in Ramnagar region" },
            { icon: <Phone size={28} />, title: "24/7 Support", desc: "Doubt clearing anytime" },
          ].map((item, i) => (
            <div key={i} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5 hover:bg-white/20 transition-all">
              <div className="text-gold mb-3">{item.icon}</div>
              <h3 className="font-bold text-white mb-1">{item.title}</h3>
              <p className="text-blue-200 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
