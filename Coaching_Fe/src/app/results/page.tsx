import TestimonialsSection from "@/components/home/TestimonialsSection";
import { Testimonial } from "@/types";

async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/testimonial`, { cache: 'no-store' });
    const data = await res.json();
    return data.responseData ?? [];
  } catch { return []; }
}

export default async function ResultsPage() {
  const testimonials = await getTestimonials();
  
  return (
    <div>
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-black">Our Results</h1>
        <p className="text-blue-200 mt-2">हमारे students की सफलता ही हमारी पहचान है</p>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title text-center mb-10 text-3xl font-black text-gray-800">Top Performers</h2>
          <div className="overflow-x-auto rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100">
            <table className="min-w-full border-collapse text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-[10px]">Student Name</th>
                  <th className="px-6 py-4 text-center font-bold uppercase tracking-wider text-[10px]">Class & Year</th>
                  <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-[10px]">Subject Scores</th>
                  <th className="px-6 py-4 text-center font-bold uppercase tracking-wider text-[10px]">Total Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {testimonials.map((t, i) => (
                  <tr key={t.id || i} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-800">{t.studentName}</td>
                    <td className="px-6 py-4 text-center text-gray-500 font-medium">{t.classYear}</td>
                    <td className="px-6 py-4 text-left">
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

                        if (pills.length === 0) return "-";
                        return (
                          <div className="flex flex-wrap gap-1.5">
                            {pills.map((p, idx) => (
                              <span key={idx} className="bg-gray-50 text-gray-600 text-[9px] font-black px-2 py-0.5 rounded-lg border border-gray-200/50 uppercase tracking-wider">
                                {p.name}: {p.score}
                              </span>
                            ))}
                          </div>
                        );
                      })()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-green-50 text-green-600 font-black px-4 py-1.5 rounded-full border border-green-100">{t.totalScore || "-"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {testimonials.length === 0 && (
            <p className="text-center py-10 text-gray-400">No results to display yet.</p>
          )}
        </div>
      </section>

      <TestimonialsSection testimonials={testimonials} />
    </div>
  );
}
