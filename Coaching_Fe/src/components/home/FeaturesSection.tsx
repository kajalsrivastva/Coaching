import { Video, FileText, MessageCircle, BarChart2, BookMarked, Trophy } from "lucide-react";

const features = [
  {
    icon: <Video size={32} />,
    title: "Live Classes",
    desc: "Interactive live sessions with Subodh Sir. Real-time doubt solving.",
  },
  {
    icon: <FileText size={32} />,
    title: "Study Material",
    desc: "Comprehensive notes, practice sheets, and previous year papers.",
  },
  {
    icon: <MessageCircle size={32} />,
    title: "Doubt Sessions",
    desc: "Daily doubt clearing sessions. No question goes unanswered.",
  },
  {
    icon: <BarChart2 size={32} />,
    title: "Progress Tracking",
    desc: "Regular tests and detailed performance analysis for each student.",
  },
  {
    icon: <BookMarked size={32} />,
    title: "Recorded Lectures",
    desc: "Access recorded lectures anytime to revise at your own pace.",
  },
  {
    icon: <Trophy size={32} />,
    title: "Mock Tests",
    desc: "Board exam pattern mock tests with detailed solutions.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold uppercase tracking-wider mb-2">Why Choose Us</p>
          <h2 className="section-title">हमारी खासियत</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            PCC में हम सिर्फ पढ़ाते नहीं, बल्कि हर student को success के लिए तैयार करते हैं।
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="card group hover:border-primary border border-transparent">
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform inline-block">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
