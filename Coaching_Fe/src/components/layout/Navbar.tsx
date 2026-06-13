"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X, Phone, LogIn, LogOut, LayoutDashboard, UserCircle, User, Lock, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSiteSettings } from "@/context/SiteSettingsContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const { settings } = useSiteSettings();
  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const notificationText = settings.site_notification || "";
  const contactPhone = settings.contact_phone || "9934457741";
  const teacherName = settings.teacher_name || "Subodh Srivastava Sir";
  const brandName = settings.brand_name || "PCC";
  const brandFullName = settings.brand_full_name || "Premier Coaching Centre";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/");
    setOpen(false);
    setDropdownOpen(false);
  };

  if (pathname.startsWith("/student-panel") || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 bg-primary shadow-lg">
      {/* Dynamic Announcement Banner Marquee */}
      {notificationText && !isAdmin && (
        <div className="bg-gradient-to-r from-gold via-yellow-400 to-gold text-primary py-2 px-4 font-black text-xs md:text-sm shadow-inner relative overflow-hidden border-b border-gold/10 flex items-center">
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }
            .animate-marquee-smooth {
              display: inline-block;
              white-space: nowrap;
              animation: marquee 25s linear infinite;
            }
            .animate-marquee-smooth:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="w-full overflow-hidden whitespace-nowrap relative flex items-center">
            <div className="animate-marquee-smooth uppercase tracking-wider cursor-pointer">
              📢 &nbsp; {notificationText} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 📢 &nbsp; {notificationText}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4 lg:gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="bg-white rounded-2xl w-14 h-14 flex items-center justify-center shadow-2xl group-hover:rotate-6 transition-all duration-500 flex-shrink-0 border-2 border-white/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="text-primary font-black text-3xl tracking-tighter relative z-10">{brandName}</span>
          </div>
          <div className="text-white flex flex-col justify-center border-l-2 border-white/10 pl-4 py-1">
            <p className="font-black text-lg md:text-xl leading-none tracking-tighter uppercase group-hover:text-gold transition-all duration-300">
              {brandFullName}
            </p>
            <p className="text-[10px] md:text-[11px] text-blue-200 font-bold uppercase tracking-[0.2em] mt-2 opacity-80 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gold rounded-full" />
              {teacherName} · Physics & Math
            </p>
          </div>
        </Link>

        {/* Desktop Nav - Hidden for Admin */}
        {!isAdmin && (
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 whitespace-nowrap">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-gold font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 flex-shrink-0">
          {!isAdmin && (
            <a
              href={`tel:${contactPhone}`}
              className="hidden xl:flex items-center gap-2 bg-accent text-white px-3 lg:px-4 py-2 rounded-lg font-semibold hover:bg-accent-light transition-colors whitespace-nowrap"
            >
              <Phone size={16} />
              {contactPhone}
            </a>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              {isAdmin ? (
                <>
                  <div className="bg-black/40 text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 border border-white/10 shadow-inner">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    SUPER ADMIN
                  </div>
                  
                  {/* Profile Dropdown */}
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="flex items-center gap-2 bg-white/10 text-white p-1.5 pr-3 rounded-full border border-white/20 hover:bg-white/20 transition-all group"
                    >
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                        <UserCircle size={22} />
                      </div>
                      <ChevronDown size={14} className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl py-2 z-[60] border border-gray-100 animate-in fade-in zoom-in duration-200">
                        <div className="px-4 py-2 border-b border-gray-50 mb-1">
                          <p className="text-xs text-gray-400 font-medium">Signed in as</p>
                          <p className="text-sm font-bold text-gray-800 truncate">{user.firstName} {user.lastName}</p>
                        </div>
                        
                        <Link
                          href="/admin/profile"
                          className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <User size={16} />
                          Profile
                        </Link>
                        
                        <Link
                          href="/admin/settings"
                          className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <Lock size={16} />
                          Change Password
                        </Link>
                        
                        <div className="border-t border-gray-50 mt-1 pt-1">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left transition-colors"
                          >
                            <LogOut size={16} />
                            Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link
                    href="/student-panel"
                    className="flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-lg font-semibold hover:bg-white/30 transition-colors text-sm"
                  >
                    <LayoutDashboard size={15} />
                    Student Panel
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-lg font-semibold hover:bg-white/20 transition-colors text-sm"
                  >
                    <LogOut size={15} />
                    Logout
                  </button>
                </>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-lg font-semibold hover:bg-white/30 transition-colors text-sm"
              >
                <LogIn size={15} />
                Student Login
              </Link>
              <Link
                href="/register"
                className="flex items-center gap-2 bg-white/10 text-white border border-white/20 px-4 py-2 rounded-lg font-semibold hover:bg-white/20 transition-colors text-sm"
              >
                Register
              </Link>
              <Link href="/enroll" className="bg-gold text-primary px-4 py-2 rounded-lg font-bold hover:bg-yellow-300 transition-colors text-sm">
                Enroll Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-primary-dark px-4 pb-4">
          {!isAdmin && navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-white py-2 border-b border-blue-700 hover:text-gold"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {!isAdmin && (
            <a href={`tel:${contactPhone}`} className="flex items-center gap-2 text-white mt-3 font-semibold">
              <Phone size={16} /> {contactPhone}
            </a>
          )}
          <div className="mt-3 flex flex-col gap-2">
            {user ? (
              <>
                {isAdmin ? (
                  <div className="flex flex-col gap-3 pt-2">
                    <div className="bg-black/40 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-2 w-fit">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                      SUPER ADMIN
                    </div>
                    <Link href="/admin/profile" onClick={() => setOpen(false)} className="flex items-center gap-2 text-white/80 hover:text-white py-1">
                      <User size={16} /> Profile
                    </Link>
                    <Link href="/admin/settings" onClick={() => setOpen(false)} className="flex items-center gap-2 text-white/80 hover:text-white py-1">
                      <Lock size={16} /> Change Password
                    </Link>
                    <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300 py-1 text-left">
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                ) : (
                  <Link href="/student-panel" onClick={() => setOpen(false)} className="flex items-center gap-2 text-gold font-semibold">
                    <LayoutDashboard size={16} /> Student Panel
                  </Link>
                )}
                {!isAdmin && (
                  <button onClick={handleLogout} className="flex items-center gap-2 text-white font-semibold">
                    <LogOut size={16} /> Logout
                  </button>
                )}
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="flex items-center gap-2 text-gold font-semibold">
                  <LogIn size={16} /> Student Login
                </Link>
                <Link href="/register" onClick={() => setOpen(false)} className="flex items-center gap-2 text-white font-semibold">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
