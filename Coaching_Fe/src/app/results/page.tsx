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
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-[10px]">Student Name</th>
                  <th className="px-6 py-4 text-center font-bold uppercase tracking-wider text-[10px]">Class & Year</th>
                  <th className="px-6 py-4 text-center font-bold uppercase tracking-wider text-[10px]">Physics</th>
                  <th className="px-6 py-4 text-center font-bold uppercase tracking-wider text-[10px]">Mathematics</th>
                  <th className="px-6 py-4 text-center font-bold uppercase tracking-wider text-[10px]">Total Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {testimonials.map((t, i) => (
                  <tr key={t.id || i} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-800">{t.studentName}</td>
                    <td className="px-6 py-4 text-center text-gray-500 font-medium">{t.classYear}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-blue-50 text-primary font-bold px-3 py-1 rounded-full border border-blue-100">{t.physicsScore || "-"}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-orange-50 text-accent font-bold px-3 py-1 rounded-full border border-orange-100">{t.mathScore || "-"}</span>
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
