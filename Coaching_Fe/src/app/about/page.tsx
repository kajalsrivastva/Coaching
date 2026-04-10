import AboutSection from "@/components/home/AboutSection";
import FeaturesSection from "@/components/home/FeaturesSection";

export default function AboutPage() {
  return (
    <div>
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-black">About PCC</h1>
        <p className="text-blue-200 mt-2">Subodh Sir - Physics & Math Expert</p>
      </div>
      <AboutSection />
      <FeaturesSection />
    </div>
  );
}
