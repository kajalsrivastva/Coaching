"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { User, Lock, LogOut, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function ProfileDropdown({ isAdminPath }: { isAdminPath?: boolean }) {
  const { user, isAdmin, logout } = useAuth();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const profilePath = isAdminPath ? "/admin/profile" : "/student-panel/profile";
  const passwordPath = isAdminPath ? "/admin/change-password" : "/student-panel/change-password";

  return (
    <div className="relative flex items-center gap-3" ref={dropdownRef}>
      {/* Role Badge */}
      <div className="hidden sm:flex bg-gray-900 text-white text-[10px] sm:text-xs font-black px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl uppercase tracking-widest shadow-md">
        {isAdmin ? "Admin" : "Student"}
      </div>

      {/* Avatar Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-lg border-2 border-primary/10 hover:border-primary/30 hover:shadow-primary/20 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        <User size={20} className="sm:w-6 sm:h-6" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-[calc(100%+0.5rem)] w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200 z-50">
          <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50">
            <p className="text-sm font-bold text-gray-800 truncate">{user.firstName} {user.lastName}</p>
            <p className="text-xs font-medium text-gray-500 truncate">{user.email}</p>
          </div>
          
          <div className="p-2 space-y-1">
            <Link 
              href={profilePath}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:text-primary hover:bg-primary/5 transition-colors"
            >
              <User size={16} /> Profile
            </Link>
            
            <Link 
              href={passwordPath}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:text-primary hover:bg-primary/5 transition-colors"
            >
              <Lock size={16} /> Change Password
            </Link>
          </div>
          
          <div className="p-2 border-t border-gray-50">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
