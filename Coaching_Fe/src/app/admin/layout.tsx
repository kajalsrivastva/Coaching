"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard, BookOpen, Users, MessageSquare,
  Phone, Settings, LogOut, Layers, Menu, X, Bell, ChevronDown, FileText, Calendar, UserCircle
} from "lucide-react";
import ProfileDropdown from "@/components/profile/ProfileDropdown";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/courses", label: "Courses", icon: BookOpen, exact: false },
  { href: "/admin/batches", label: "Batches", icon: Layers, exact: false },
  { href: "/admin/study-materials", label: "Study Materials", icon: FileText, exact: false },
  { href: "/admin/enrollments", label: "Enrollments", icon: Users, exact: false },
  { href: "/admin/attendance", label: "Attendance", icon: Calendar, exact: false },
  { href: "/admin/tests", label: "Mock Tests", icon: FileText, exact: false },
  { href: "/admin/testimonials", label: "Toppers & Results", icon: MessageSquare, exact: false },
  { href: "/admin/contacts", label: "Contact Queries", icon: Phone, exact: false },
  { href: "/admin/settings", label: "Site Settings", icon: Settings, exact: false },
  { href: "/admin/profile", label: "My Profile", icon: UserCircle, exact: false },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && (!user || !isAdmin)) {
      router.push("/login");
    }
  }, [hydrated, user, isAdmin, router]);

  if (!hydrated || !user || !isAdmin) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <p className="text-gray-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  const isActive = (item: typeof navItems[0]) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  const currentPage = navItems.find((i) => isActive(i))?.label ?? "Admin";

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-primary flex flex-col transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        {/* <div className="px-6 py-8 border-b border-white/5 flex items-center justify-between">
          <Link href="/" className="flex flex-col gap-3 group transition-transform hover:scale-[1.02]">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-all duration-300">
              <span className="text-primary font-black text-xl tracking-tighter">PCC</span>
            </div>
            <div>
              <p className="font-black text-white text-sm tracking-tight leading-none uppercase">Premier Coaching Centre</p>
              <p className="text-blue-300/60 text-[9px] mt-1.5 font-bold uppercase tracking-widest">Admin Panel</p>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/60 hover:text-white p-2 hover:bg-white/10 rounded-xl transition-colors">
            <X size={20} />
          </button>
        </div> */}

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10">
          <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em] px-3 mb-4">Core Management</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-300
                  ${active
                    ? "bg-white text-primary shadow-xl shadow-black/10 scale-[1.02]"
                    : "text-blue-100/70 hover:bg-white/5 hover:text-white hover:translate-x-1"
                  }`}
              >
                <div className={`p-1.5 rounded-lg transition-colors ${active ? "bg-primary/5 text-primary" : "text-inherit"}`}>
                  <Icon size={18} strokeWidth={2.5} />
                </div>
                {item.label}
                {active && (
                  <div className="ml-auto w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer with Logout */}
        <div className="p-4 mt-auto border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-bold text-red-300 hover:bg-red-500/10 hover:text-red-200 transition-all group"
          >
            <div className="p-1.5 rounded-lg bg-red-500/10 text-red-400 group-hover:bg-red-500/20 group-hover:text-red-300 transition-colors">
              <LogOut size={18} strokeWidth={2.5} />
            </div>
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header for mobile toggle, page title, and profile dropdown */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between flex-shrink-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-500 hover:text-primary transition-colors"
            >
              <Menu size={22} />
            </button>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Admin Dashboard</span>
              <h1 className="text-xl font-black text-gray-800 leading-none hidden lg:block">{currentPage}</h1>
              <h1 className="text-sm font-black text-gray-800 leading-none lg:hidden">{currentPage}</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <ProfileDropdown isAdminPath />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
