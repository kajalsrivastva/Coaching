import Link from "next/link";
import { BookOpen, Clock, Users, Star } from "lucide-react";
import { Course } from "@/types";

// Fallback static data when API is unavailable
const fallbackCourses: Course[] = [
  {
    id: 0, title: "Class 11th Physics", subject: "Physics", className: "Class 11",
    shortDescription: "Complete Class 11 Physics syllabus with NCERT + competitive exam preparation.",
    description: "", fee: 8000, duration: "1 Year", totalSeats: 50, badgeText: "New Batch",
    displayOrder: 0, batches: []
  },
  {
    id: 0, title: "Class 11th Mathematics", subject: "Math", className: "Class 11",
    shortDescription: "Complete Class 11 Math syllabus with problem-solving techniques.",
    description: "", fee: 8000, duration: "1 Year", totalSeats: 50, badgeText: "New Batch",
    displayOrder: 1, batches: []
  },
  {
    id: 0, title: "Physics + Math Combo", subject: "Combo", className: "Class 11",
    shortDescription: "Complete Physics & Math together at a discounted price.",
    description: "", fee: 14000, duration: "1 Year", totalSeats: 30, badgeText: "Best Value",
    displayOrder: 2, batches: []
  },
];

export default function CoursesSection({ courses }: { courses?: Course[] }) {
  const displayCourses = courses && courses.length > 0 ? courses : fallbackCourses;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold uppercase tracking-wider mb-2">Our Courses</p>
          <h2 className="section-title">Available Courses</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Class 11th के नए बैच 02 April 2026 से शुरू हो रहे हैं। अभी enroll करें।
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {displayCourses.map((course, i) => (
            <div key={course.id || i} className="card border border-gray-100 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <BookOpen size={24} className="text-primary" />
                </div>
                {course.badgeText && (
                  <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    {course.badgeText}
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{course.shortDescription}</p>

              <div className="flex gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                <span className="flex items-center gap-1"><Users size={14} /> {course.totalSeats} seats</span>
              </div>

              <div className="mt-auto pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <p className="text-xs text-gray-400">Batch</p>
                    <p className="font-semibold text-primary">
                      {course.batches?.[0]
                        ? new Date(course.batches[0].startDate).toLocaleDateString("en-IN")
                        : "Starting Soon"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Fee</p>
                    <p className="font-bold text-accent text-lg">₹{course.fee.toLocaleString()}/year</p>
                  </div>
                </div>
                <Link href="/enroll" className="btn-primary w-full text-center block">
                  Enroll Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
