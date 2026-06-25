"use client";
import { useState } from "react";
import { Phone, MapPin, Mail, Send } from "lucide-react";
import toast from "react-hot-toast";
import { useSiteSettings } from "@/context/SiteSettingsContext";

export default function ContactSection() {
  const { settings } = useSiteSettings();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const contactPhone = settings.contact_phone || "9934457741";
  const contactEmail = settings.contact_email || "info@pcccoaching.com";
  const contactAddress = settings.contact_address || "Ramnagar, Bihar";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.responseCode === 200) {
        toast.success("Message sent! We'll contact you soon.");
        setForm({ name: "", phone: "", message: "" });
      } else {
        toast.error(data.responseMessage || "Something went wrong.");
      }
    } catch {
      toast.error("Failed to send. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
        {/* Info */}
        <div>
          <p className="text-accent font-semibold uppercase tracking-wider mb-2">Contact Us</p>
          <h2 className="section-title">हमसे संपर्क करें</h2>
          <p className="text-gray-500 mb-8">
            Admission या किसी भी जानकारी के लिए हमसे contact करें।
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-4 rounded-xl">
                <Phone size={24} className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Phone</p>
                <a href={`tel:${contactPhone}`} className="text-primary hover:underline text-lg font-bold">
                  {contactPhone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-4 rounded-xl">
                <MapPin size={24} className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Location</p>
                <p className="text-gray-500">{contactAddress}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-4 rounded-xl">
                <Mail size={24} className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Email</p>
                <a href={`mailto:${contactEmail}`} className="text-primary hover:underline">
                  {contactEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="card">
          <h3 className="text-xl font-bold mb-6">Send us a message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                required
                suppressHydrationWarning
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Your phone number"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your message or query..."
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
