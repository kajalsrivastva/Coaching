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
  // Use provided courses if available and not empty, otherwise use fallback
  const displayCourses = courses && courses.length > 0 ? courses : fallbackCourses;
  
  // Group courses by class (Class 9, 10, 11, 12, etc.)
  // Handle case where className might be null or undefined
  const classes = Array.from(new Set(displayCourses.map(c => c.className || "Other"))).sort();

  return (
    <section id="courses" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-3">Explore our Programs</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Available Courses</h2>
          <div className="w-20 h-1.5 bg-gold mx-auto rounded-full mb-6" />
          <p className="text-gray-500 max-w-xl mx-auto font-medium">
            अपने भविष्य को संवारने के लिए सही कोर्स चुनें। नए बैच जल्द शुरू हो रहे हैं।
          </p>
        </div>

        {classes.map((className) => (
          <div key={className} className="mb-16 last:mb-0">
            <div className="flex items-center gap-4 mb-8">
              <h3 className="text-2xl font-black text-gray-800 bg-white px-6 py-2 rounded-2xl shadow-sm border border-gray-100">{className}</h3>
              <div className="flex-1 h-px bg-gray-100" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayCourses
                .filter(c => (c.className || "Other") === className)
                .map((course, i) => (
                  <div key={course.id || i} className="group bg-white rounded-[2.5rem] p-8 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-gray-100 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
                    
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <BookOpen size={28} className="transition-colors" />
                      </div>
                      {course.badgeText && (
                        <span className="bg-gold text-primary text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                          {course.badgeText}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-primary transition-colors">{course.title}</h3>
                    <p className="text-gray-500 text-sm mb-8 leading-relaxed font-medium line-clamp-2">{course.shortDescription}</p>

                    <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100/50 group-hover:bg-white transition-colors">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                          <Clock size={10} /> Duration
                        </p>
                        <p className="text-sm font-black text-gray-800">{course.duration}</p>
                      </div>
                      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100/50 group-hover:bg-white transition-colors">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                          <Users size={10} /> Batch Seats
                        </p>
                        <p className="text-sm font-black text-gray-800">
                          {course.batches && course.batches.length > 0 
                            ? course.batches[0].totalSeats 
                            : course.totalSeats}
                        </p>
                      </div>
                    </div>

                    {/* Dynamic Batch & Seats Booking Info (Real Premium Look) */}
                    {course.batches && course.batches.length > 0 ? (
                      (() => {
                        const activeBatch = course.batches[0];
                        const filledSeats = activeBatch.filledSeats || 0;
                        const totalSeats = activeBatch.totalSeats || course.totalSeats || 50;
                        const availableSeats = Math.max(0, totalSeats - filledSeats);
                        const filledPercentage = Math.min(100, Math.round((filledSeats / totalSeats) * 100));
                        const isFull = availableSeats <= 0 || activeBatch.status?.toLowerCase() === "full";

                        return (
                          <div className="mb-6 relative z-10">
                            <div className="flex justify-between items-center text-xs font-bold mb-2">
                              <span className="text-primary font-black uppercase tracking-wider flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping inline-block" />
                                {activeBatch.batchName}
                              </span>
                              <span className={`${isFull ? "text-red-500 font-black" : filledPercentage > 80 ? "text-orange-500 font-black" : "text-gray-500 font-bold"}`}>
                                {isFull ? "Admissions Full" : `${availableSeats} Seats Left`}
                              </span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-1 shadow-inner border border-gray-200/50">
                              <div 
                                className={`h-full rounded-full transition-all duration-1000 ${
                                  isFull 
                                    ? "bg-red-500" 
                                    : filledPercentage > 80 
                                      ? "bg-gradient-to-r from-orange-500 to-red-500" 
                                      : "bg-gradient-to-r from-primary to-blue-500"
                                }`} 
                                style={{ width: `${filledPercentage}%` }} 
                              />
                            </div>
                            <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                              <span>{filledPercentage}% filled</span>
                              <span>{filledSeats}/{totalSeats} enrolled</span>
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      <div className="mb-6 relative z-10 py-3 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center">
                        <p className="text-xs text-gray-400 font-bold">Next batch opening soon!</p>
                      </div>
                    )}

                    <div className="mt-auto pt-6 border-t border-gray-50 relative z-10">
                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                            {course.batches && course.batches[0] && course.batches[0].status 
                              ? `${course.batches[0].status} Batch` 
                              : "Upcoming Batch"}
                          </p>
                          <p className="font-black text-primary text-lg">
                            {course.batches && course.batches[0]
                              ? new Date(course.batches[0].startDate).toLocaleDateString("en-IN", { day: '2-digit', month: 'short' })
                              : "TBA"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Course Fee</p>
                          <p className="font-black text-gray-900 text-2xl">₹{course.fee.toLocaleString()}</p>
                        </div>
                      </div>
                      
                      {(() => {
                        const activeBatch = course.batches?.[0];
                        const isFull = activeBatch && (activeBatch.totalSeats - activeBatch.filledSeats <= 0 || activeBatch.status?.toLowerCase() === "full");
                        
                        return isFull ? (
                          <div className="w-full py-4 rounded-2xl font-bold bg-red-50 text-red-600 border border-red-200 text-center select-none uppercase tracking-wider text-xs">
                            Admissions Closed
                          </div>
                        ) : (
                          <Link href="/enroll" className="btn-primary w-full py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                            Enroll Now <Star size={16} className="fill-white" />
                          </Link>
                        );
                      })()}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
