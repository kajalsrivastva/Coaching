"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { FileText, Link as LinkIcon, FileCheck, LogOut, Search, BookOpen, GraduationCap, Lock, Unlock, DollarSign } from "lucide-react";
import Link from "next/link";

export default function StudentPanelPage() {
  const { user, isAdmin, logout, hydrated } = useAuth();
  const router = useRouter();
  const [materials, setMaterials] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (user && !isAdmin) {
      fetchCourses();
      fetchMaterials();
      fetchEnrollments();
    }
  }, [user, isAdmin]);

  const fetchEnrollments = async () => {
    try {
      const res = await api.get(endpoints.enrollment.myEnrollments);
      // Only approved enrollments give access
      setEnrollments((res.data.responseData || []).filter((e: any) => e.status === "Approved" || e.status === "APPROVED"));
    } catch (e) {
      console.error(e);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await api.get(endpoints.courses.list);
      setCourses(res.data.responseData || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchMaterials = async () => {
    try {
      const res = await api.get(endpoints.studyMaterials.list);
      setMaterials(res.data.responseData || []);
    } catch (e) {
      console.error(e);
    }
  };

  if (!user || isAdmin) {
    return null;
  }

  const filteredMaterials = materials.filter(m => {
    const matchCourse = selectedCourse === "All" || m.courseId.toString() === selectedCourse;
    const matchSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        (m.description && m.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCourse && matchSearch;
  });

  return (
    <div className="space-y-8">
        
        {/* Welcome Banner */}
        <div className="bg-white rounded-3xl p-8 mb-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-black text-gray-800 mb-2">
              Welcome back, <span className="text-primary">{user.firstName}!</span> 👋
            </h2>
            <p className="text-gray-500 font-medium">Access your study materials, notes, and test papers below.</p>
          </div>
          <div className="relative z-10 bg-primary/10 text-primary p-4 rounded-2xl">
            <GraduationCap size={48} />
          </div>
        </div>

        {/* Quick Actions */}
        {enrollments.length > 0 ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Link href="/student-panel/attendance" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:border-primary hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileCheck size={24} />
            </div>
            <span className="font-bold text-gray-800">My Attendance</span>
          </Link>

          <Link href="/student-panel/tests" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:border-primary hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileText size={24} />
            </div>
            <span className="font-bold text-gray-800">Mock Tests</span>
          </Link>

          <Link href="/student-panel/payments" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:border-primary hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <DollarSign size={24} />
            </div>
            <span className="font-bold text-gray-800">Fees & Payments</span>
          </Link>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search materials..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all font-medium"
            />
          </div>
          <div className="relative md:w-72 flex-shrink-0">
            <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm appearance-none font-medium text-gray-700"
            >
              <option value="All">All Courses</option>
              {courses.map(c => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Materials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((m) => {
            const hasAccess = !m.isPremium || enrollments.some(e => 
              e.courseName === m.courseTitle && 
              (!m.batchId || e.batchId === m.batchId)
            );
            
            return (
            <div key={m.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/30 transition-all group flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl group-hover:scale-110 transition-transform ${hasAccess ? "bg-blue-50 text-primary" : "bg-gray-100 text-gray-400"}`}>
                  {m.type === "PDF" ? <FileText size={24} /> : m.type === "Video" ? <LinkIcon size={24} /> : <FileCheck size={24} />}
                </div>
                <div className="flex items-center gap-2">
                  {m.isPremium ? (
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 ${hasAccess ? "bg-green-50 text-green-600 border border-green-100" : "bg-amber-50 text-amber-600 border border-amber-100"}`}>
                      {hasAccess ? <><Unlock size={10} /> Unlocked</> : <><Lock size={10} /> Premium</>}
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Free
                    </span>
                  )}
                  <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {m.type}
                  </span>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                {m.title}
              </h3>
              
              {m.description && (
                <p className="text-sm text-gray-500 mb-4 line-clamp-3">
                  {m.description}
                </p>
              )}

              <div className="mt-auto pt-6 flex items-center justify-between border-t border-gray-50">
                <span className="text-xs font-semibold text-gray-400 truncate max-w-[150px]">
                  {m.courseTitle || "Study Material"}
                </span>
                
                {hasAccess ? (
                  <a 
                    href={m.fileUrl.startsWith('http') ? m.fileUrl : `${process.env.NEXT_PUBLIC_API_URL?.replace('/api','')}${m.fileUrl}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="bg-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-primary-light transition-colors shadow-md shadow-primary/20"
                  >
                    {m.type === "Video" || m.type === "Link" ? "Open Link" : "View / Download"}
                  </a>
                ) : (
                  <button 
                    onClick={() => alert("This is a premium material. Please complete your enrollment/admission in this course to unlock it.")}
                    className="bg-gray-100 text-gray-500 text-sm font-bold px-5 py-2.5 rounded-xl cursor-not-allowed flex items-center gap-2"
                  >
                    <Lock size={16} /> Locked
                  </button>
                )}
              </div>
            </div>
          )})}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen size={32} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No materials found</h3>
            <p className="text-gray-500 max-w-sm mx-auto">
              We couldn't find any study materials matching your criteria. Try changing your filters or check back later.
            </p>
          </div>
        )}
          </>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm mt-8">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">You haven't enrolled yet!</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              You need to purchase or enroll in a course to access study materials, mock tests, and attendance tracking.
            </p>
            <Link href="/student-panel/courses" className="btn-primary inline-block">
              Browse Courses
            </Link>
          </div>
        )}
    </div>
  );
}
