"use client";
import Link from "next/link";
import { Phone, Star, Users, Award, ArrowRight, Play } from "lucide-react";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { SiteSetting } from "@/types";

export default function HeroSection() {
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get(endpoints.siteSettings.list);
        const data: SiteSetting[] = res.data.responseData ?? [];
        const map: Record<string, string> = {};
        data.forEach(s => map[s.settingKey] = s.settingValue);
        setSettings(map);
      } catch { }
    };
    fetchSettings();
  }, []);

  const heroBadge = settings.hero_badge || "नया बैच शुरू हो रहा है - 2026";
  const heroTitle = settings.hero_title || "PCC - Subodh Srivastava Sir";
  const heroSubtitle = settings.hero_subtitle || "Class 10th & 12th Physics & Math के लिए सर्वश्रेष्ठ कोचिंग";
  const heroDescription = settings.hero_description || "प्रत्येक वर्ष की तरह इस वर्ष भी Ramnagar क्षेत्र में सफलता का परचम लहराने के बाद, चलो साथ मिलकर सफलता के नए milestone स्थापित करें!";

  return (
    <section className="bg-gradient-to-br from-primary via-primary-dark to-[#0a192f] text-white min-h-[95vh] flex items-center relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary-light/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gold/5 blur-[150px] animate-pulse duration-[5s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Content */}
        <div className="animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-2xl text-sm font-bold mb-8 border border-white/10 shadow-2xl">
            <div className="w-2 h-2 bg-gold rounded-full animate-ping" />
            <span className="text-gold tracking-wider uppercase text-[10px]">{heroBadge}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
            {heroTitle.split('-')[0]}<span className="text-gold">-{heroTitle.split('-')[1]}</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-bold text-blue-100/90 mb-8 leading-relaxed max-w-xl">
            {heroSubtitle}
          </h2>
          
          <p className="text-blue-100/70 text-lg mb-12 font-hindi leading-loose max-w-2xl font-medium">
            {heroDescription}
          </p>

          <div className="flex flex-wrap gap-6 mb-12">
            <Link href="/enroll" className="group bg-gold hover:bg-yellow-400 text-primary px-10 py-5 rounded-[2rem] font-black shadow-2xl shadow-gold/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-3">
              अभी Enroll करें
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:9934457741"
              className="group flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 text-white px-8 py-5 rounded-[2rem] font-bold hover:bg-white/10 transition-all"
            >
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                <Phone size={18} />
              </div>
              9934457741
            </a>
          </div>

          {/* Stats Section */}
          <div className="flex flex-wrap gap-12 pt-8 border-t border-white/10">
            {[
              { label: "Students", val: "500+", icon: <Users size={16} /> },
              { label: "Experience", val: "10+", icon: <Award size={16} /> },
              { label: "Success", val: "95%", icon: <Star size={16} /> },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gold border border-white/5">
                  {s.icon}
                </div>
                <div>
                  <p className="text-2xl font-black text-white leading-none mb-1">{s.val}</p>
                  <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content - Visual Feature Cards */}
        <div className="hidden lg:grid grid-cols-2 gap-6 animate-in fade-in zoom-in duration-1000 delay-200">
          {[
            { icon: <Users size={32} />, title: "Small Batches", desc: "Personal attention to every single student", color: "from-blue-500 to-blue-600" },
            { icon: <Award size={32} />, title: "Expert Faculty", desc: "Subodh Sir with 10+ years of deep experience", color: "from-gold to-yellow-600" },
            { icon: <Star size={32} />, title: "Proven Results", desc: "Top results consistently in Ramnagar region", color: "from-emerald-500 to-emerald-600" },
            { icon: <Play size={32} />, title: "Digital Learning", desc: "Modern teaching with latest digital tools", color: "from-purple-500 to-purple-600" },
          ].map((item, i) => (
            <div key={i} className={`group relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 transition-all hover:bg-white/10 hover:-translate-y-2 duration-500 overflow-hidden`}>
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${item.color} opacity-[0.05] rounded-bl-[4rem] transition-all group-hover:opacity-[0.1]`} />
              <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-black text-xl text-white mb-2 tracking-tight">{item.title}</h3>
              <p className="text-blue-100/50 text-sm leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
