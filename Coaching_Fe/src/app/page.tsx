import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import CoursesSection from "@/components/home/CoursesSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactSection from "@/components/home/ContactSection";
import CTABanner from "@/components/home/CTABanner";
import { Course, Testimonial } from "@/types";

async function getCourses(): Promise<Course[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/course`, { next: { revalidate: 60 } });
    const data = await res.json();
    return data.responseData ?? [];
  } catch { return []; }
}

async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/testimonial/featured`, { next: { revalidate: 60 } });
    const data = await res.json();
    return data.responseData ?? [];
  } catch { return []; }
}

export default async function Home() {
  const [courses, testimonials] = await Promise.all([getCourses(), getTestimonials()]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <CoursesSection courses={courses} />
      <FeaturesSection />
      <TestimonialsSection testimonials={testimonials} />
      <CTABanner />
      <ContactSection />
    </>
  );
}
