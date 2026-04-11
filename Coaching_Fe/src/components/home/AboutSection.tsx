"use client";
import { CheckCircle, User, Award, GraduationCap, Users } from "lucide-react";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { SiteSetting } from "@/types";

const defaultHighlights = [
  "10+ वर्षों का अनुभव Physics & Math पढ़ाने का",
  "Ramnagar क्षेत्र में सर्वश्रेष्ठ परिणाम",
  "Concept-based teaching methodology",
  "Regular tests और performance tracking",
  "Doubt clearing sessions daily",
  "Study material provided",
];

export default function AboutSection() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get(endpoints.siteSettings.list);
        const data: SiteSetting[] = res.data.responseData ?? [];
        const map: Record<string, string> = {};
        data.forEach(s => map[s.settingKey] = s.settingValue);
        setSettings(map);
      } catch { } finally { setLoading(false); }
    };
    fetchSettings();
  }, []);

  const teacherName = settings.teacher_name || "Subodh Srivastava Sir";
  const teacherPhoto = settings.teacher_photo || "";
  const teacherExperience = settings.teacher_experience || "10+";
  const teacherStudents = settings.teacher_students || "500+";
  const teacherResults = settings.teacher_results || "95%";
  const aboutText = settings.about_text || "PCC (Premier Coaching Centre) Ramnagar क्षेत्र का सबसे भरोसेमंद coaching institute है। Subodh Srivastava Sir के मार्गदर्शन में सैकड़ों छात्रों ने अपने सपने पूरे किए हैं। हमारी teaching methodology concept-based है जो students को deep understanding देती है।";
  
  const highlightsStr = settings.about_highlights || "";
  const highlights = highlightsStr ? highlightsStr.split("|") : defaultHighlights;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image/Stats Section */}
          <div className="relative group">
            {/* Background blobs */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-colors" />

            <div className="relative bg-white rounded-[3rem] p-4 shadow-2xl shadow-gray-200 border border-gray-100 group-hover:scale-[1.01] transition-all duration-500">
              <div className="aspect-[4/5] bg-gray-50 rounded-[2.5rem] overflow-hidden relative border-4 border-white shadow-inner">
                {teacherPhoto ? (
                  <img src={teacherPhoto} alt={teacherName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/5">
                    <User size={80} className="text-primary/10" />
                  </div>
                )}
                {/* Floating Badge */}
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 border border-white/20">
                  <Award className="text-gold" size={18} />
                  <span className="text-xs font-black text-gray-800 uppercase tracking-wider">Top Educator</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="absolute -bottom-10 left-10 right-10 bg-primary rounded-3xl p-6 shadow-2xl shadow-primary/30 flex justify-between items-center">
                <div className="text-center flex-1 border-r border-white/10">
                  <div className="flex items-center justify-center gap-1 text-gold mb-1">
                    <GraduationCap size={14} />
                    <p className="text-2xl font-black">{teacherExperience}</p>
                  </div>
                  <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest">Experience</p>
                </div>
                <div className="text-center flex-1 border-r border-white/10">
                  <div className="flex items-center justify-center gap-1 text-gold mb-1">
                    <Users size={14} />
                    <p className="text-2xl font-black">{teacherStudents}</p>
                  </div>
                  <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest">Students</p>
                </div>
                <div className="text-center flex-1">
                  <div className="flex items-center justify-center gap-1 text-gold mb-1">
                    <Award size={14} />
                    <p className="text-2xl font-black">{teacherResults}</p>
                  </div>
                  <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest">Results</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="mt-12 lg:mt-0">
            <div className="mb-10">
              <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-3">Learn from the Best</p>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
                About <span className="text-primary">{teacherName}</span>
              </h2>
              <div className="w-20 h-2 bg-gold rounded-full mb-8" />
              <p className="text-gray-600 text-lg leading-relaxed font-hindi font-medium mb-8">
                {aboutText}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-center gap-3 group/item p-3 rounded-2xl hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                    <CheckCircle size={18} className="text-green-500" />
                  </div>
                  <span className="text-gray-700 font-hindi font-semibold text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:9934457741" className="btn-primary px-8 py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group">
                Call Now: 9934457741
                <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <CheckCircle size={14} />
                </div>
              </a>
              <a href="#courses" className="px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl font-bold transition-all text-center">
                Explore Courses
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
