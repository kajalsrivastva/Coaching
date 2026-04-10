import TestimonialsSection from "@/components/home/TestimonialsSection";

const toppers = [
  { name: "Rahul Kumar", year: "2025", physics: 95, math: 92 },
  { name: "Priya Singh", year: "2025", physics: 91, math: 98 },
  { name: "Amit Sharma", year: "2024", physics: 94, math: 90 },
  { name: "Sneha Gupta", year: "2024", physics: 97, math: 95 },
  { name: "Vikash Yadav", year: "2023", physics: 93, math: 96 },
  { name: "Pooja Kumari", year: "2023", physics: 90, math: 94 },
];

export default function ResultsPage() {
  return (
    <div>
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-black">Our Results</h1>
        <p className="text-blue-200 mt-2">हमारे students की सफलता ही हमारी पहचान है</p>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title text-center mb-10">Top Performers</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-4 py-3 text-left rounded-tl-lg">Student Name</th>
                  <th className="px-4 py-3 text-center">Year</th>
                  <th className="px-4 py-3 text-center">Physics</th>
                  <th className="px-4 py-3 text-center rounded-tr-lg">Mathematics</th>
                </tr>
              </thead>
              <tbody>
                {toppers.map((t, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-4 py-3 font-semibold">{t.name}</td>
                    <td className="px-4 py-3 text-center text-gray-500">{t.year}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-blue-100 text-primary font-bold px-3 py-1 rounded-full">{t.physics}/100</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-orange-100 text-accent font-bold px-3 py-1 rounded-full">{t.math}/100</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </div>
  );
}
