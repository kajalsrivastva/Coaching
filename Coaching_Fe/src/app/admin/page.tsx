"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Enrollment, ContactQuery, Course, Batch } from "@/types";
import Link from "next/link";
import {
  BookOpen, Users, MessageSquare, Phone,
  TrendingUp, Clock, CheckCircle, XCircle,
  ArrowRight, AlertCircle, Layers
} from "lucide-react";

interface DashboardStats {
  totalCourses: number;
  totalBatches: number;
  totalEnrollments: number;
  pendingEnrollments: number;
  approvedEnrollments: number;
  totalContacts: number;
  newContacts: number;
  totalTestimonials: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCourses: 0, totalBatches: 0, totalEnrollments: 0,
    pendingEnrollments: 0, approvedEnrollments: 0,
    totalContacts: 0, newContacts: 0, totalTestimonials: 0,
  });
  const [recentEnrollments, setRecentEnrollments] = useState<Enrollment[]>([]);
  const [recentContacts, setRecentContacts] = useState<ContactQuery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [coursesRes, batchesRes, enrollmentsRes, contactsRes, testimonialsRes] = await Promise.all([
          api.get(endpoints.courses.list),
          api.get(endpoints.batches.list),
          api.get(endpoints.enrollment.list),
          api.get(endpoints.contact.list),
          api.get(endpoints.testimonials.list),
        ]);

        const enrollments: Enrollment[] = enrollmentsRes.data.responseData ?? [];
        const contacts: ContactQuery[] = contactsRes.data.responseData ?? [];

        setStats({
          totalCourses: coursesRes.data.responseData?.length ?? 0,
          totalBatches: batchesRes.data.responseData?.length ?? 0,
          totalEnrollments: enrollments.length,
          pendingEnrollments: enrollments.filter((e) => e.status === "Pending").length,
          approvedEnrollments: enrollments.filter((e) => e.status === "Approved").length,
          totalContacts: contacts.length,
          newContacts: contacts.filter((c) => c.status === "New").length,
          totalTestimonials: testimonialsRes.data.responseData?.length ?? 0,
        });

        setRecentEnrollments(enrollments.slice(0, 5));
        setRecentContacts(contacts.slice(0, 5));
      } catch {
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const statCards = [
    {
      label: "Total Courses",
      value: stats.totalCourses,
      icon: BookOpen,
      color: "bg-blue-500",
      light: "bg-blue-50 text-blue-600",
      href: "/admin/courses",
    },
    {
      label: "Active Batches",
      value: stats.totalBatches,
      icon: Layers,
      color: "bg-indigo-500",
      light: "bg-indigo-50 text-indigo-600",
      href: "/admin/batches",
    },
    {
      label: "Total Enrollments",
      value: stats.totalEnrollments,
      icon: Users,
      color: "bg-green-500",
      light: "bg-green-50 text-green-600",
      href: "/admin/enrollments",
    },
    {
      label: "Pending Approvals",
      value: stats.pendingEnrollments,
      icon: Clock,
      color: "bg-yellow-500",
      light: "bg-yellow-50 text-yellow-600",
      href: "/admin/enrollments",
    },
    {
      label: "Contact Queries",
      value: stats.totalContacts,
      icon: Phone,
      color: "bg-orange-500",
      light: "bg-orange-50 text-orange-600",
      href: "/admin/contacts",
    },
    {
      label: "New Queries",
      value: stats.newContacts,
      icon: AlertCircle,
      color: "bg-red-500",
      light: "bg-red-50 text-red-600",
      href: "/admin/contacts",
    },
    {
      label: "Testimonials",
      value: stats.totalTestimonials,
      icon: MessageSquare,
      color: "bg-purple-500",
      light: "bg-purple-50 text-purple-600",
      href: "/admin/testimonials",
    },
    {
      label: "Approved Students",
      value: stats.approvedEnrollments,
      icon: CheckCircle,
      color: "bg-teal-500",
      light: "bg-teal-50 text-teal-600",
      href: "/admin/enrollments",
    },
  ];

  const enrollmentStatusColor: Record<string, string> = {
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  const contactStatusColor: Record<string, string> = {
    New: "bg-blue-100 text-blue-700",
    Contacted: "bg-yellow-100 text-yellow-700",
    Resolved: "bg-green-100 text-green-700",
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <p className="text-gray-400 text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black">Welcome to PCC Admin Panel</h2>
            <p className="text-blue-200 text-sm mt-1">
              Here's what's happening with your coaching center today.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2">
            <TrendingUp size={18} className="text-gold" />
            <span className="text-sm font-semibold">{stats.approvedEnrollments} Students Active</span>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <Link key={i} href={card.href} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2.5 rounded-xl ${card.light}`}>
                  <Icon size={20} />
                </div>
                <ArrowRight size={14} className="text-gray-300 group-hover:text-primary transition-colors mt-1" />
              </div>
              <p className="text-2xl font-black text-gray-800">{card.value}</p>
              <p className="text-gray-500 text-xs mt-1">{card.label}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent data tables */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Enrollments */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users size={18} className="text-primary" />
              <h3 className="font-bold text-gray-800">Recent Enrollments</h3>
            </div>
            <Link href="/admin/enrollments" className="text-xs text-primary hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentEnrollments.length === 0 ? (
              <p className="text-center py-8 text-gray-400 text-sm">No enrollments yet</p>
            ) : (
              recentEnrollments.map((e) => (
                <div key={e.id} className="px-6 py-3.5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800 text-sm truncate">{e.studentName}</p>
                    <p className="text-xs text-gray-400 truncate">{e.courseName} · {e.phone}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ml-3 ${enrollmentStatusColor[e.status] ?? "bg-gray-100 text-gray-600"}`}>
                    {e.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Contact Queries */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Phone size={18} className="text-primary" />
              <h3 className="font-bold text-gray-800">Recent Contact Queries</h3>
            </div>
            <Link href="/admin/contacts" className="text-xs text-primary hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentContacts.length === 0 ? (
              <p className="text-center py-8 text-gray-400 text-sm">No queries yet</p>
            ) : (
              recentContacts.map((c) => (
                <div key={c.id} className="px-6 py-3.5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800 text-sm truncate">{c.name}</p>
                    <p className="text-xs text-gray-400 truncate">{c.phone} · {c.message?.slice(0, 40)}{c.message?.length > 40 ? "..." : ""}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ml-3 ${contactStatusColor[c.status] ?? "bg-gray-100 text-gray-600"}`}>
                    {c.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Add Course", href: "/admin/courses", icon: BookOpen, color: "text-blue-600 bg-blue-50 hover:bg-blue-100" },
            { label: "Add Batch", href: "/admin/batches", icon: Layers, color: "text-indigo-600 bg-indigo-50 hover:bg-indigo-100" },
            { label: "View Enrollments", href: "/admin/enrollments", icon: Users, color: "text-green-600 bg-green-50 hover:bg-green-100" },
            { label: "Site Settings", href: "/admin/settings", icon: MessageSquare, color: "text-purple-600 bg-purple-50 hover:bg-purple-100" },
          ].map((action, i) => {
            const Icon = action.icon;
            return (
              <Link
                key={i}
                href={action.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors ${action.color}`}
              >
                <Icon size={18} />
                {action.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
