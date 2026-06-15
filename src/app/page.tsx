import HeroSection from "@/components/home/HeroSection";
import FeatureGrid from "@/components/home/FeatureGrid";
import StatsBanner from "@/components/home/StatsBanner";
import CTASection from "@/components/home/CTASection";
import { HowItWorks } from "@/components/home/HowItWorks";

export default function Home() {
  return (
    <div className="relative bg-[#0a0a0f]">
      <div className="gradient-mesh fixed inset-0 pointer-events-none" />
      <div className="batik-overlay fixed inset-0 pointer-events-none" />

      <HeroSection />
      <FeatureGrid />
      <StatsBanner />
      <HowItWorks />
      <CTASection />
    </div>
  );
}
