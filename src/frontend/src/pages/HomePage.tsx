import FeaturesSection from "../components/FeaturesSection";
import Footer from "../components/Footer";
import FounderSection from "../components/FounderSection";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import SurveySection from "../components/SurveySection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <FounderSection />
        <SurveySection />
      </main>
      <Footer />
    </div>
  );
}
