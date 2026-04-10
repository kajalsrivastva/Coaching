"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard, BookOpen, Users, MessageSquare,
  Phone, Settings, LogOut, Layers
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/admin/courses", label: "Courses", icon: <BookOpen size={18} /> },
  { href: "/admin/batches", label: "Batches", icon: <Layers size={18} /> },
  { href: "/admin/enrollments", label: "Enrollments", icon: <Users size={18} /> },
  { href: "/admin/testimonials", label: "Testimonials", icon: <MessageSquare size={18} /> },
  { href: "/admin/contacts", label: "Contact Queries", icon: <Phone size={18} /> },
  { href: "/admin/settings", label: "Site Settings", icon: <Settings size={18} /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || !isAdmin) router.push("/admin/login");
  }, [user, isAdmin, router]);

  if (!user || !isAdmin) return null;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white flex flex-col">
        <div className="p-6 border-b border-blue-700">
          <p className="font-black text-xl">PCC Admin</p>
          <p className="text-blue-300 text-sm">{user.firstName} {user.lastName}</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium"
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-blue-700">
          <button
            onClick={() => { logout(); router.push("/admin/login"); }}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-white/10 w-full text-sm font-medium"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
