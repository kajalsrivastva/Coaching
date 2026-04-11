import CoursesSection from "@/components/home/CoursesSection";
import { Course } from "@/types";

async function getCourses(): Promise<Course[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/course`, { cache: 'no-store' });
    const data = await res.json();
    return data.responseData ?? [];
  } catch { return []; }
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <div className="pt-4">
      <div className="bg-primary text-white py-20 text-center relative overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
        
        <div className="relative z-10">
          <h1 className="text-5xl font-black tracking-tight mb-4">Our Courses</h1>
          <div className="w-24 h-1.5 bg-gold mx-auto rounded-full mb-6" />
          <p className="text-blue-100 text-lg max-w-2xl mx-auto font-medium">
            Explore our comprehensive coaching programs designed for excellence in Physics and Mathematics.
          </p>
        </div>
      </div>
      <CoursesSection courses={courses} />
    </div>
  );
}
