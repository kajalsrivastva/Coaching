"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { BookOpen, Users, MessageSquare, Phone } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ courses: 0, enrollments: 0, testimonials: 0, contacts: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [courses, enrollments, testimonials, contacts] = await Promise.all([
          api.get(endpoints.courses.list),
          api.get(endpoints.enrollment.list),
          api.get(endpoints.testimonials.list),
          api.get(endpoints.contact.list),
        ]);
        setStats({
          courses: courses.data.responseData?.length ?? 0,
          enrollments: enrollments.data.responseData?.length ?? 0,
          testimonials: testimonials.data.responseData?.length ?? 0,
          contacts: contacts.data.responseData?.length ?? 0,
        });
      } catch {}
    };
    fetchStats();
  }, []);

  const cards = [
    { label: "Total Courses", value: stats.courses, icon: <BookOpen size={28} />, color: "bg-blue-500" },
    { label: "Enrollments", value: stats.enrollments, icon: <Users size={28} />, color: "bg-green-500" },
    { label: "Testimonials", value: stats.testimonials, icon: <MessageSquare size={28} />, color: "bg-purple-500" },
    { label: "Contact Queries", value: stats.contacts, icon: <Phone size={28} />, color: "bg-orange-500" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-black text-gray-800 mb-8">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white rounded-2xl shadow p-6 flex items-center gap-4">
            <div className={`${card.color} text-white p-3 rounded-xl`}>{card.icon}</div>
            <div>
              <p className="text-2xl font-black text-gray-800">{card.value}</p>
              <p className="text-gray-500 text-sm">{card.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
