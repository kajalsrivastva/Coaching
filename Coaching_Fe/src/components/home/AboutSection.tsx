import { CheckCircle } from "lucide-react";

const highlights = [
  "10+ वर्षों का अनुभव Physics & Math पढ़ाने का",
  "Ramnagar क्षेत्र में सर्वश्रेष्ठ परिणाम",
  "Concept-based teaching methodology",
  "Regular tests और performance tracking",
  "Doubt clearing sessions daily",
  "Study material provided",
];

export default function AboutSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Image placeholder */}
        <div className="relative">
          <div className="bg-gradient-to-br from-primary to-primary-light rounded-3xl p-8 text-white text-center shadow-2xl">
            <div className="w-32 h-32 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-5xl font-black">SS</span>
            </div>
            <h3 className="text-2xl font-black">Subodh Sir</h3>
            <p className="text-blue-200 mt-1">Physics & Mathematics Expert</p>
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
              <div>
                <p className="text-2xl font-black text-gold">10+</p>
                <p className="text-xs text-blue-200">Years</p>
              </div>
              <div>
                <p className="text-2xl font-black text-gold">500+</p>
                <p className="text-xs text-blue-200">Students</p>
              </div>
              <div>
                <p className="text-2xl font-black text-gold">95%</p>
                <p className="text-xs text-blue-200">Results</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 bg-accent text-white rounded-2xl px-6 py-3 font-bold shadow-lg">
            🏆 Top Educator
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="text-accent font-semibold uppercase tracking-wider mb-2">About Us</p>
          <h2 className="section-title">Subodh Sir के बारे में</h2>
          <p className="text-gray-600 mb-6 text-lg leading-relaxed font-hindi">
            PCC (Prabhat Coaching Centre) Ramnagar क्षेत्र का सबसे भरोसेमंद coaching institute है।
            Subodh Sir के मार्गदर्शन में सैकड़ों छात्रों ने अपने सपने पूरे किए हैं।
            हमारी teaching methodology concept-based है जो students को deep understanding देती है।
          </p>
          <ul className="space-y-3 mb-8">
            {highlights.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 font-hindi">{item}</span>
              </li>
            ))}
          </ul>
          <a href="tel:9934457741" className="btn-primary inline-flex items-center gap-2">
            Contact Now: 9934457741
          </a>
        </div>
      </div>
    </section>
  );
}
