"use client";
import Link from "next/link";
import { Phone, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Course, Batch } from "@/types";
import { useSiteSettings } from "@/context/SiteSettingsContext";

export default function CTABanner() {
  const [latestBatch, setLatestBatch] = useState<Batch | null>(null);
  const { settings } = useSiteSettings();

  const contactPhone = settings.contact_phone || "9934457741";

  useEffect(() => {
    const fetchLatestBatch = async () => {
      try {
        const res = await api.get(endpoints.batches.list);
        const batches: Batch[] = res.data.responseData ?? [];
        // Sort by start date and get the most recent upcoming one
        const upcoming = batches
          .filter(b => b.status === "Upcoming")
          .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
        
        if (upcoming.length > 0) {
          setLatestBatch(upcoming[0]);
        }
      } catch { }
    };
    fetchLatestBatch();
  }, []);

  if (!latestBatch) return null;

  return (
    <section className="bg-gradient-to-r from-accent to-orange-500 py-16">
      <div className="max-w-4xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-black mb-4">
          {latestBatch.courseName} का नया बैच शुरू हो रहा है!
        </h2>
        <p className="text-orange-100 text-lg mb-2 font-hindi">
          {latestBatch.batchName} - Limited seats available हैं।
        </p>
        <div className="flex items-center justify-center gap-2 text-xl font-bold mb-8">
          <Calendar size={24} />
          दिनांक: {new Date(latestBatch.startDate).toLocaleDateString("en-IN", { day: '2-digit', month: 'long', year: 'numeric' })}
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/enroll"
            className="bg-white text-accent font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg text-lg"
          >
            अभी Seat Book करें
          </Link>
          <a
            href={`tel:${contactPhone}`}
            className="flex items-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-lg"
          >
            <Phone size={20} />
            Call: {contactPhone}
          </a>
        </div>
      </div>
    </section>
  );
}
