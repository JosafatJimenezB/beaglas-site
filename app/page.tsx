import HeroSlider from "@/components/HeroSlider";
import TeamGrid from "@/components/TeamGrid";
import BloopersSection from "@/components/BloopersSection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-black">
      <HeroSlider />
      <TeamGrid />
      <BloopersSection />
      <Testimonials />
      <Footer />
      
      {/* Placeholder for other sections */}
      <div className="hidden">
        <p className="font-mono text-gray-500">More content coming soon...</p>
      </div>
    </main>
  );
}
