"use client";
import Link from "next/link";
import { Phone, MapPin, Mail, Facebook, Youtube, Instagram } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSiteSettings } from "@/context/SiteSettingsContext";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import api, { endpoints } from "@/lib/api";
import { Course } from "@/types";

export default function Footer() {
  const { isAdmin } = useAuth();
  const { settings } = useSiteSettings();
  const [courses, setCourses] = useState<Course[]>([]);
  const pathname = usePathname();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get(endpoints.courses.list);
        setCourses(res.data.responseData ?? []);
      } catch { }
    };
    if (!isAdmin) {
      fetchCourses();
    }
  }, [isAdmin]);

  if (isAdmin || pathname.startsWith("/student-panel") || pathname.startsWith("/admin")) return null;

  const contactPhone = settings.contact_phone || "9934457741";
  const contactEmail = settings.contact_email || "info@pcccoaching.com";
  const contactAddress = settings.contact_address || "Ramnagar, Bihar";
  const brandName = settings.brand_name || "PCC";
  const brandFullName = settings.brand_full_name || "Premier Coaching Centre";
  const teacherName = settings.teacher_name || "Subodh Srivastava Sir";
  const aboutDescription = settings.about_description || "Subodh Srivastava Sir के मार्गदर्शन में Physics & Math में सफलता का परचम लहराएं। Ramnagar क्षेत्र का सर्वश्रेष्ठ कोचिंग संस्थान।";

  const defaultFooterCourses = [
    "Class 11th Physics",
    "Class 11th Mathematics",
    "Class 12th Physics",
    "Class 12th Mathematics",
    "JEE Foundation"
  ];

  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white rounded-xl w-10 h-10 flex items-center justify-center">
              <span className="text-primary font-black text-lg">{brandName}</span>
            </div>
            <div>
              <p className="font-black text-xl leading-none">{brandName}</p>
              <p className="text-[10px] text-blue-300 font-bold uppercase tracking-wider">{brandFullName}</p>
            </div>
          </div>
          <p className="text-blue-200 text-sm">
            {aboutDescription}
          </p>
          <div className="flex gap-3 mt-4">
            <a href="#" aria-label="Facebook" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" aria-label="Youtube" className="hover:text-gold transition-colors"><Youtube size={20} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-gold">Quick Links</h3>
          <ul className="space-y-2 text-blue-200">
            {["Home", "Courses", "About", "Results", "Contact"].map((item) => (
              <li key={item}>
                <Link href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`} className="hover:text-white transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-gold">Courses</h3>
          <ul className="space-y-2 text-blue-200 text-sm">
            {courses.length > 0 ? (
              courses.slice(0, 5).map((course) => (
                <li key={course.id}>
                  <Link href="/courses" className="hover:text-white transition-colors">
                    {course.title}
                  </Link>
                </li>
              ))
            ) : (
              defaultFooterCourses.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))
            )}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-gold">Contact Us</h3>
          <ul className="space-y-3 text-blue-200 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-accent" />
              <a href={`tel:${contactPhone}`} className="hover:text-white">{contactPhone}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-accent mt-0.5" />
              <span>{contactAddress}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-accent" />
              <a href={`mailto:${contactEmail}`} className="hover:text-white">{contactEmail}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-blue-800 text-center py-4 text-blue-300 text-sm">
        © {new Date().getFullYear()} {brandName} - {teacherName}. All rights reserved.
      </div>
    </footer>
  );
}
