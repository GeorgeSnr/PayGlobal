import { DownloadApp } from "@/components/DownloadApp";
import { FeatureCards } from "@/components/FeatureCards";
import FeaturesSection from "@/components/FeaturesSection";
import { GopayHeader } from "@/components/GopayHeader";
import HeroSection from "@/components/HeroSection";
import { MoneyMoveFaster } from "@/components/MoneyMoveFaster";
import { MoneyWithoutBorders } from "@/components/MoneyWithoutBorders";
import { SaveWorldwide } from "@/components/SaveWorldwide";
import { ScrollingBanner } from "@/components/ScrollingBanner";
import { Testimonials } from "@/components/Testimonials";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection/>
      <ScrollingBanner />
      <FeaturesSection/>
      <FeatureCards />
      <MoneyWithoutBorders />
      <SaveWorldwide />
      <MoneyMoveFaster/>
      <Testimonials />
      <DownloadApp />
    </div>
  );
}
