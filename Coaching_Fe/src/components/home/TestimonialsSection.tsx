"use client";
import { Star, Quote, User, Trophy, Medal, Award, Sparkles, Phone, MapPin } from "lucide-react";
import { Testimonial } from "@/types";
import { useSiteSettings } from "@/context/SiteSettingsContext";

export default function TestimonialsSection({ testimonials }: { testimonials?: Testimonial[] }) {
  const { settings } = useSiteSettings();

  const displayTestimonials = testimonials && testimonials.length > 0 
    ? testimonials.filter(t => t.isFeatured).sort((a, b) => a.displayOrder - b.displayOrder)
    : [];

  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "";

  // Dynamic Settings
  const contactPhone = settings.contact_phone || "9934457741";
  const brandFullName = settings.brand_full_name || "Premier Coaching Centre";
  const teacherName = settings.teacher_name || "Subodh Srivastava Sir";
  const contactAddress = settings.contact_address || "Bela Gola, Harinagar";

  if (!displayTestimonials || displayTestimonials.length === 0) {
    return (
      <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-100 text-center">
        <div className="max-w-md mx-auto px-6 py-10 bg-white p-8 rounded-3xl border border-gray-100 shadow-xl">
          <Trophy size={48} className="text-gold mx-auto mb-4 animate-bounce" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Our Toppers & Results</h3>
          <p className="text-gray-500 text-sm font-hindi">
            अभी कोई टॉपर रिकॉर्ड मौजूद नहीं है। एडमिन पैनल से नए रिकॉर्ड जोड़ते ही यहाँ लाइव प्रदर्शित होने लगेंगे!
          </p>
        </div>
      </section>
    );
  }

  // Score parsing helper to sort toppers for the podium
  const getNumericScore = (t: Testimonial) => {
    const scoreStr = t.totalScore || t.physicsScore || t.mathScore || "0";
    const num = parseFloat(scoreStr.replace(/[^0-9.]/g, ""));
    return isNaN(num) ? 0 : num;
  };

  // Sort by score to get top 3
  const sortedToppers = [...displayTestimonials].sort((a, b) => getNumericScore(b) - getNumericScore(a));
  
  // Prepare podium slots (Rank 1, 2, 3) dynamically from actual DB entries
  const podiumToppers = sortedToppers.slice(0, 3);

  // Display podium in visual order: [Rank 2, Rank 1, Rank 3] depending on count
  let visualPodium: Testimonial[] = [];
  if (podiumToppers.length === 3) {
    visualPodium = [podiumToppers[1], podiumToppers[0], podiumToppers[2]];
  } else if (podiumToppers.length === 2) {
    visualPodium = [podiumToppers[1], podiumToppers[0]];
  } else if (podiumToppers.length === 1) {
    visualPodium = [podiumToppers[0]];
  }

  // Group by Class dynamically based on remaining/all testimonials
  const uniqueClasses = Array.from(
    new Set(
      displayTestimonials
        .map((t) => {
          if (!t.classYear) return "Other";
          return t.classYear.split(",")[0].trim();
        })
        .filter(Boolean)
    )
  );

  const classGroups = uniqueClasses.length > 0 ? uniqueClasses : ["Class 12th", "Class 10th", "JEE/NEET"];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* BANNER SECTION: Inspired by Bihar Board Toppers Poster */}
        <div className="relative bg-gradient-to-br from-[#0c2340] via-[#103057] to-[#08182b] rounded-[3rem] p-8 md:p-12 shadow-2xl border-4 border-gold/30 overflow-hidden mb-24">
          {/* Confetti / Lights effect */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent opacity-60 pointer-events-none" />
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10 pointer-events-none" />
          
          {/* Floating sparks */}
          <div className="absolute top-10 left-10 text-gold/20 animate-pulse"><Sparkles size={32} /></div>
          <div className="absolute bottom-10 right-10 text-gold/20 animate-pulse delay-500"><Sparkles size={40} /></div>

          {/* Partner logos / header */}
          <div className="grid md:grid-cols-2 gap-8 items-center justify-between border-b border-white/10 pb-8 mb-12 relative z-10">
            {/* PCC Box */}
            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="bg-gradient-to-br from-red-600 to-red-800 text-white font-black text-2xl px-4 py-2 rounded-xl shadow-lg border border-red-500 animate-pulse">
                PCC
              </div>
              <div className="text-left">
                <h4 className="text-white font-black text-lg tracking-tight leading-none">{brandFullName}</h4>
                <p className="text-blue-300 text-xs mt-1 font-bold">{teacherName} | Physics & Math</p>
              </div>
            </div>

            {/* ACC Box */}
            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 md:justify-end md:text-right">
              <div className="text-left md:text-right">
                <h4 className="text-white font-black text-lg tracking-tight leading-none">ACC - Akash Coaching</h4>
                <p className="text-green-300 text-xs mt-1 font-bold">Rupesh Rai Sir | Chemistry & Biology</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white font-black text-2xl px-4 py-2 rounded-xl shadow-lg border border-blue-500 order-first md:order-last">
                ACC
              </div>
            </div>
          </div>

          {/* Poster Center Headline */}
          <div className="text-center mb-16 relative z-10">
            <div className="inline-block bg-gradient-to-r from-red-600 via-gold to-orange-500 text-white text-xs font-black uppercase tracking-[0.25em] px-6 py-2 rounded-full shadow-lg border border-gold/40 mb-6 animate-bounce">
              🏆 WALL OF FAME 🏆
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400 tracking-tight leading-none uppercase filter drop-shadow-md">
              Our Toppers in Bihar Board
            </h2>
            <div className="w-48 h-1.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full mt-4 mb-3" />
            <p className="text-blue-100 text-lg font-medium tracking-wide font-hindi">
              हमारे students के results ही हमारी मेहनत और लगन की पहचान हैं।
            </p>
          </div>

          {/* PODIUM DISPLAY */}
          <div className="flex flex-col md:flex-row items-end justify-center gap-6 lg:gap-12 relative z-10 max-w-5xl mx-auto pt-10">
            {visualPodium.map((topper, index) => {
              if (!topper) return null;
              
              // Ranks correspond to visual position: index 0 = Rank 2 (Left), index 1 = Rank 1 (Center), index 2 = Rank 3 (Right)
              const rank = index === 0 ? 2 : index === 1 ? 1 : 3;
              const isFirst = rank === 1;

              // Styles based on Rank
              const frameColor = isFirst 
                ? "border-yellow-400 shadow-yellow-500/20 bg-gradient-to-b from-yellow-400 to-amber-600" 
                : rank === 2 
                  ? "border-slate-300 shadow-slate-400/10 bg-gradient-to-b from-slate-300 to-slate-500" 
                  : "border-amber-700 shadow-amber-800/10 bg-gradient-to-b from-amber-700 to-amber-900";

              const badgeColor = isFirst 
                ? "bg-yellow-400 text-slate-900" 
                : rank === 2 
                  ? "bg-slate-300 text-slate-900" 
                  : "bg-amber-600 text-white";

              const icon = isFirst 
                ? <Trophy className="text-yellow-300 fill-yellow-300 animate-bounce" size={32} /> 
                : rank === 2 
                  ? <Medal className="text-slate-300" size={24} /> 
                  : <Award className="text-amber-600" size={24} />;

              return (
                <div 
                  key={topper.id || rank} 
                  className={`flex flex-col items-center w-full md:w-64 transition-all duration-500 hover:scale-105 ${
                    isFirst ? "order-first md:order-none z-20 -translate-y-6 md:-translate-y-10" : "z-10"
                  }`}
                >
                  {/* Crown on top for Rank 1 */}
                  {isFirst && (
                    <div className="text-yellow-400 mb-2 filter drop-shadow-[0_0_8px_rgba(250,204,21,0.6)] animate-bounce">
                      👑
                    </div>
                  )}

                  {/* Frame */}
                  <div className={`p-1.5 rounded-[2.5rem] shadow-2xl border-4 ${frameColor} relative`}>
                    
                    {/* Score Badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-black px-4 py-1.5 rounded-full border-2 border-white shadow-md tracking-wider">
                      {topper.totalScore || "450+"}
                    </div>

                    <div className="w-48 h-48 rounded-[2rem] overflow-hidden bg-slate-800 flex items-center justify-center border-2 border-white/20">
                      {topper.imageUrl ? (
                        <img 
                          src={topper.imageUrl.startsWith('http') ? topper.imageUrl : `${baseUrl}${topper.imageUrl}`} 
                          alt={topper.studentName} 
                          className="w-full h-full object-cover" 
                        />
                      ) : (
                        <User size={64} className="text-white/20 animate-pulse" />
                      )}
                    </div>
                    
                    {/* Rank Badge */}
                    <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 ${badgeColor} font-black text-xs px-5 py-1.5 rounded-full shadow-md border border-white/20 uppercase tracking-widest`}>
                      Rank {rank}
                    </div>
                  </div>

                  {/* Name and info below Frame */}
                  <div className="text-center mt-6">
                    <h3 className="text-white font-black text-xl tracking-tight leading-none mb-1">{topper.studentName}</h3>
                    <p className="text-blue-200 text-xs font-bold uppercase tracking-wider">{topper.classYear.split(',')[0]} ({topper.classYear.split(',')[1]?.trim() || "2026"})</p>
                  </div>

                  {/* Podium Stand */}
                  <div className={`w-full h-24 md:h-32 mt-6 rounded-t-3xl border-t border-white/10 flex flex-col justify-center items-center shadow-inner relative overflow-hidden bg-gradient-to-b from-white/10 to-white/0 backdrop-blur-lg`}>
                    <div className="absolute inset-0 bg-white/5" />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="mb-1">{icon}</div>
                      <span className="text-white/40 text-[10px] font-black tracking-widest uppercase">Topper</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Join Banner bottom note matching poster */}
          <div className="mt-16 text-center border-t border-white/10 pt-8 relative z-10">
            <h4 className="text-yellow-400 font-black text-xl md:text-2xl tracking-tight mb-2 uppercase">
              Join us to enhance your knowledge & Add your name in toppers list!
            </h4>
            <p className="text-blue-200 text-sm font-medium flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-4 font-hindi">
              <span className="flex items-center gap-2"><MapPin size={16} className="text-red-500" /> Address: {contactAddress}</span>
              <span className="flex items-center gap-2"><Phone size={16} className="text-green-400" /> Subodh Sir: {contactPhone}</span>
              <span className="flex items-center gap-2"><Phone size={16} className="text-green-400" /> Rupesh Sir: 8319348454</span>
            </p>
          </div>

        </div>

        {/* FEEDBACK & TESTIMONIALS SECTION (Dynamic list categorized by classes) */}
        <div className="text-center mb-12">
          <p className="text-accent font-semibold uppercase tracking-wider mb-2">Student Feedback</p>
          <h2 className="section-title">What Our Students Say</h2>
          <p className="text-gray-500 max-w-xl mx-auto font-medium font-hindi">
            सफल छात्रों के अनुभव और उनकी ज़ुबानी कोचिंग की गुणवत्ता।
          </p>
        </div>

        {classGroups.map((className) => {
          const groupResults = displayTestimonials.filter(t => {
            if (!t.classYear) return className === "Other";
            return t.classYear.startsWith(className);
          });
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

                    <div className="flex-1 mb-6">
                      <p className="text-gray-600 leading-relaxed font-medium italic font-hindi relative z-10">
                        &ldquo;{t.content}&rdquo;
                      </p>
                    </div>

                    {/* Subject Pills */}
                    {(() => {
                      const selectedClass = t.classYear?.split(',')[0] || "";
                      const isSchoolClass = ["Class 8th", "Class 9th", "Class 10th"].includes(selectedClass);
                      const isCollegeClass = ["Class 11th", "Class 12th", "JEE/NEET"].includes(selectedClass);
                      
                      const cleanMark = (val?: string) => {
                        if (!val) return "";
                        return val.split('/')[0];
                      };

                      let pills: { name: string; score: string }[] = [];
                      if (isSchoolClass) {
                        if (t.mathScore) pills.push({ name: "Math", score: cleanMark(t.mathScore) });
                        if (t.scienceScore) pills.push({ name: "Sci", score: cleanMark(t.scienceScore) });
                        if (t.socialSciScore) pills.push({ name: "S.Sci", score: cleanMark(t.socialSciScore) });
                        if (t.englishScore) pills.push({ name: "Eng", score: cleanMark(t.englishScore) });
                        if (t.hindiScore) pills.push({ name: "Hindi", score: cleanMark(t.hindiScore) });
                        if (t.sanskritScore) pills.push({ name: "Sans", score: cleanMark(t.sanskritScore) });
                      } else if (isCollegeClass) {
                        if (t.physicsScore) pills.push({ name: "Phy", score: cleanMark(t.physicsScore) });
                        if (t.chemistryScore) pills.push({ name: "Chem", score: cleanMark(t.chemistryScore) });
                        if (t.mathScore) pills.push({ name: "Math", score: cleanMark(t.mathScore) });
                        if (t.biologyScore) pills.push({ name: "Bio", score: cleanMark(t.biologyScore) });
                        if (t.englishScore) pills.push({ name: "Eng", score: cleanMark(t.englishScore) });
                      } else if (t.customScoresJson) {
                        try {
                          const parsed = JSON.parse(t.customScoresJson);
                          pills = Object.entries(parsed)
                            .filter(([_, v]) => v)
                            .map(([k, v]) => ({ name: k, score: String(v) }));
                        } catch {}
                      }

                      if (pills.length === 0) return null;
                      return (
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {pills.map((p, idx) => (
                            <span key={idx} className="bg-gray-50 text-gray-600 text-[9px] font-black px-2 py-0.5 rounded-lg border border-gray-200/50 uppercase tracking-wider">
                              {p.name}: {p.score}
                            </span>
                          ))}
                        </div>
                      );
                    })()}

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
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{t.classYear ? (t.classYear.split(',')[1]?.trim() || t.classYear) : ""}</p>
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
