"use client";
import { Star, Quote, User, Trophy, Medal, Award, Sparkles, Phone, MapPin, Download } from "lucide-react";
import { Testimonial } from "@/types";
import { useSiteSettings } from "@/context/SiteSettingsContext";
import html2canvas from "html2canvas";

export default function TestimonialsSection({ testimonials }: { testimonials?: Testimonial[] }) {
  const { settings } = useSiteSettings();

  const allFeatured = testimonials && testimonials.length > 0 
    ? testimonials.filter(t => t.isFeatured).sort((a, b) => a.displayOrder - b.displayOrder)
    : [];

  const topperRecords = allFeatured.filter(t => t.content === "TOPPER_RECORD");
  const feedbackRecords = allFeatured.filter(t => t.content !== "TOPPER_RECORD");

  if (!allFeatured || allFeatured.length === 0) {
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

  // Sort by displayOrder first, then fallback to score to get top 3
  const sortedToppers = [...topperRecords].sort((a, b) => {
    if (a.displayOrder !== b.displayOrder) {
      return a.displayOrder - b.displayOrder;
    }
    return getNumericScore(b) - getNumericScore(a);
  });
  
  // Assign real ranks so we don't rely on visual index
  const podiumToppers = sortedToppers.slice(0, 3).map((topper, idx) => ({
    ...topper,
    actualRank: idx + 1
  }));

  // Display podium in visual order
  let visualPodium: (Testimonial & { actualRank: number })[] = [];
  if (podiumToppers.length === 3) {
    // 2nd Rank, 1st Rank, 3rd Rank
    visualPodium = [podiumToppers[1], podiumToppers[0], podiumToppers[2]];
  } else if (podiumToppers.length === 2) {
    // 1st Rank, 2nd Rank
    visualPodium = [podiumToppers[0], podiumToppers[1]];
  } else if (podiumToppers.length === 1) {
    visualPodium = [podiumToppers[0]];
  }

  // Group by Class dynamically based on remaining/all feedbacks
  const uniqueClasses = Array.from(
    new Set(
      feedbackRecords
        .map((t) => {
          if (!t.classYear) return "Other";
          return t.classYear.split(",")[0].trim();
        })
        .filter(Boolean)
    )
  );

  const classGroups = uniqueClasses.length > 0 ? uniqueClasses : ["Class 12th", "Class 10th", "JEE/NEET"];

  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "";

  // Dynamic Settings
  const contactPhone = settings.contact_phone || "9934457741";
  const brandFullName = settings.brand_full_name || "Premier Coaching Centre";
  const teacherName = settings.teacher_name || "Subodh Srivastava Sir";
  const contactAddress = settings.contact_address || "Bela Gola, Harinagar";
  const brandShortName = settings.brand_short_name || "PCC";
  const brandSubjects = settings.brand_subjects || "Physics & Math";
  const partnerFullName = settings.partner_full_name || "ACC - Akash Coaching";
  const partnerShortName = settings.partner_short_name || "ACC";
  const partnerTeacherName = settings.partner_teacher_name || "Rupesh Rai Sir";
  const partnerSubjects = settings.partner_subjects || "Chemistry & Biology";
  const partnerPhone = settings.partner_phone || "8319348454";

  const getProxiedImageUrl = (url: string) => {
    if (!url) return "";
    const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;
    return `/api/proxy-image?url=${encodeURIComponent(fullUrl)}`;
  };

  const handleDownload = async () => {
    const banner = document.getElementById("toppers-banner");
    if (!banner) return;
    
    // Add downloading class to hide button during capture if needed
    banner.classList.add("downloading");
    
    try {
      // Wait for custom fonts to be fully loaded
      await document.fonts.ready;
      
      const canvas = await html2canvas(banner, {
        scale: 2, // High resolution
        useCORS: true, // Allow cross-origin images
        backgroundColor: "#0c2340", // Set background explicitly
        windowWidth: 1024, // Force desktop width for media queries (perfect poster size)
        onclone: (clonedDoc) => {
          const clonedBanner = clonedDoc.getElementById("toppers-banner");
          if (clonedBanner) {
            clonedBanner.style.fontFamily = "Arial, Helvetica, sans-serif";
            const elements = clonedBanner.querySelectorAll('*');
            for (let i = 0; i < elements.length; i++) {
              (elements[i] as HTMLElement).style.fontFamily = "Arial, Helvetica, sans-serif";
              (elements[i] as HTMLElement).style.letterSpacing = "normal";
            }
          }
        }
      });
      
      const image = canvas.toDataURL("image/jpeg", 0.95);
      const link = document.createElement("a");
      link.href = image;
      link.download = `${brandShortName}_Toppers_Wall.jpg`;
      link.click();
    } catch (error) {
      console.error("Failed to capture image", error);
    } finally {
      banner.classList.remove("downloading");
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* BANNER SECTION: Inspired by Bihar Board Toppers Poster */}
        {visualPodium.length > 0 && (
        <div className="relative mb-24 group">
          <div 
            id="toppers-banner"
            className="relative bg-gradient-to-br from-[#0c2340] via-[#103057] to-[#08182b] rounded-[3rem] p-8 md:p-12 shadow-2xl border-4 border-gold/30 overflow-hidden"
          >
            {/* Download Button (hidden in exported image via CSS class if needed, or absolute positioned outside) */}
            <button 
              onClick={handleDownload}
              title="Download Banner"
              className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl border border-white/20 backdrop-blur-md transition-all md:opacity-0 md:group-hover:opacity-100 shadow-lg flex items-center gap-2 [.downloading_&]:hidden"
            >
              <Download size={20} />
              <span className="text-sm font-bold hidden md:inline">Download</span>
            </button>

            {/* Confetti / Lights effect */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent opacity-60 pointer-events-none" />
          
          {/* Floating sparks */}
          <div className="absolute top-10 left-10 text-gold/20 animate-pulse"><Sparkles size={32} /></div>
          <div className="absolute bottom-10 right-10 text-gold/20 animate-pulse delay-500"><Sparkles size={40} /></div>

          {/* Partner logos / header */}
          <div className="flex flex-col md:flex-row justify-between border-b border-white/10 pb-8 mb-12 relative z-10 space-y-4 md:space-y-0">
            {/* PCC Box */}
            <div className="flex items-center space-x-4 bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="bg-gradient-to-br from-red-600 to-red-800 text-white font-black text-2xl px-4 py-2 rounded-xl shadow-lg border border-red-500 animate-pulse flex-shrink-0">
                {brandShortName}
              </div>
              <div className="text-left">
                <h4 className="text-white font-black text-lg leading-tight">{brandFullName}</h4>
                <p className="text-blue-300 text-xs mt-1 font-bold">{teacherName} | {brandSubjects}</p>
              </div>
            </div>

            {/* ACC Box */}
            <div className="flex items-center space-x-4 bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 md:text-right">
              <div className="text-left md:text-right">
                <h4 className="text-white font-black text-lg leading-tight">{partnerFullName}</h4>
                <p className="text-green-300 text-xs mt-1 font-bold">{partnerTeacherName} | {partnerSubjects}</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white font-black text-2xl px-4 py-2 rounded-xl shadow-lg border border-blue-500 order-first md:order-last flex-shrink-0">
                {partnerShortName}
              </div>
            </div>
          </div>

          {/* Poster Center Headline */}
          <div className="text-center mb-16 relative z-10">
            <div className="inline-block bg-gradient-to-r from-red-600 via-gold to-orange-500 text-white text-xs font-black uppercase px-6 py-2 rounded-full shadow-lg border border-gold/40 mb-6 animate-bounce">
              🏆 WALL OF FAME 🏆
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-yellow-400 leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
              OUR TOPPERS IN BIHAR BOARD
            </h2>
            <div className="w-48 h-1.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full mt-4 mb-3" />
            <p className="text-blue-100 text-lg font-medium tracking-wide font-hindi">
              हमारे students के results ही हमारी मेहनत और लगन की पहचान हैं।
            </p>
          </div>

          {/* PODIUM DISPLAY */}
          <div className="flex flex-col md:flex-row items-end justify-center space-y-6 md:space-y-0 md:space-x-6 lg:space-x-12 relative z-10 max-w-5xl mx-auto pt-10">
            {visualPodium.map((topper, index) => {
              if (!topper) return null;
              
              // Use the actual rank from sorting instead of hardcoded visual index logic
              const rank = topper.actualRank;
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
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-black px-4 py-1.5 rounded-full border-2 border-white shadow-md">
                      {topper.totalScore || "450+"}
                    </div>

                    <div className="w-48 h-48 rounded-[2rem] overflow-hidden bg-slate-800 flex items-center justify-center border-2 border-white/20">
                      {topper.imageUrl ? (
                        <img 
                          crossOrigin="anonymous"
                          src={getProxiedImageUrl(topper.imageUrl)} 
                          alt={topper.studentName} 
                          className="w-full h-full object-cover" 
                        />
                      ) : (
                        <User size={64} className="text-white/20 animate-pulse" />
                      )}
                    </div>
                    
                    {/* Rank Badge */}
                    <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 ${badgeColor} font-black text-xs px-5 py-1.5 rounded-full shadow-md border border-white/20`}>
                      RANK {rank}
                    </div>
                  </div>

                  {/* Name and info below Frame */}
                  <div className="text-center mt-6">
                    <h3 className="text-white font-black text-xl mb-1">{topper.studentName}</h3>
                    <p className="text-blue-200 text-xs font-bold">{(topper.classYear.split(',')[0] + " (" + (topper.classYear.split(',')[1]?.trim() || "2026") + ")").toUpperCase()}</p>
                  </div>

                  {/* Podium Stand */}
                  <div className={`w-full h-24 md:h-32 mt-6 rounded-t-3xl border-t border-white/10 flex flex-col justify-center items-center shadow-inner relative overflow-hidden bg-gradient-to-b from-white/10 to-white/0 backdrop-blur-lg`}>
                    <div className="absolute inset-0 bg-white/5" />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="mb-1">{icon}</div>
                      <span className="text-white/40 text-[10px] font-black">TOPPER</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Join Banner bottom note matching poster */}
          <div className="mt-16 text-center border-t border-white/10 pt-8 relative z-10">
            <h4 className="text-yellow-400 font-black text-xl md:text-2xl mb-2">
              JOIN US TO ENHANCE YOUR KNOWLEDGE & ADD YOUR NAME IN TOPPERS LIST!
            </h4>
            <p className="text-blue-200 text-sm font-medium flex flex-wrap items-center justify-center space-x-6 mt-4 font-hindi">
              <span className="flex items-center space-x-2"><MapPin size={16} className="text-red-500" /> <span>Address: {contactAddress}</span></span>
              <span className="flex items-center space-x-2"><Phone size={16} className="text-green-400" /> <span>Subodh Sir: {contactPhone}</span></span>
              <span className="flex items-center space-x-2"><Phone size={16} className="text-green-400" /> <span>Rupesh Sir: {partnerPhone}</span></span>
            </p>
          </div>

          </div>
        </div>
        )}

        {/* FEEDBACK & TESTIMONIALS SECTION (Dynamic list categorized by classes) */}
        {feedbackRecords.length > 0 && (
          <>
            <div className="text-center mb-12">
              <p className="text-accent font-semibold uppercase tracking-wider mb-2">Student Feedback</p>
              <h2 className="section-title">What Our Students Say</h2>
              <p className="text-gray-500 max-w-xl mx-auto font-medium font-hindi">
                सफल छात्रों के अनुभव और उनकी ज़ुबानी कोचिंग की गुणवत्ता।
              </p>
            </div>

            {classGroups.map((className) => {
              const groupResults = feedbackRecords.filter(t => {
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
                          <img crossOrigin="anonymous" src={getProxiedImageUrl(t.imageUrl)} alt={t.studentName} className="w-full h-full object-cover" />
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
        </>
        )}
      </div>
    </section>
  );
}
