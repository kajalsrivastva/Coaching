"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProfileDropdown from "@/components/profile/ProfileDropdown";

export default function StudentPanelLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, logout, hydrated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (hydrated && (!user || isAdmin)) {
      router.push("/login");
    }
  }, [hydrated, user, isAdmin, router]);

  if (!hydrated || !user || isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <span className="animate-spin text-primary">Loading...</span>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const isTestEngine = pathname.includes("/take");
  const isRootDashboard = pathname === "/student-panel";

  if (isTestEngine) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-primary text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-white text-primary font-black w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-sm">
              PCC
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none tracking-tight">Student Portal</h1>
              <p className="text-blue-200 text-xs mt-0.5">Premier Coaching Centre</p>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <ProfileDropdown />
          </div>
        </div>
      </header>

      {/* Top Navigation Bar / Back Button for Inner Pages */}
      {!isRootDashboard && (
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <button 
              onClick={() => router.push("/student-panel")}
              className="flex items-center gap-2 text-gray-600 hover:text-primary font-bold text-sm transition-colors"
            >
              <ArrowLeft size={18} /> Back to Dashboard
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {children}
      </main>
    </div>
  );
}
