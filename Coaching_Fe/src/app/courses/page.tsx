import CoursesSection from "@/components/home/CoursesSection";

export default function CoursesPage() {
  return (
    <div className="pt-4">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-black">Our Courses</h1>
        <p className="text-blue-200 mt-2">Class 11th Physics & Math - New Batch 2026</p>
      </div>
      <CoursesSection />
    </div>
  );
}
