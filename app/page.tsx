import HeroSection from "@/components/home/HeroSection";
import PlatformStrip from "@/components/home/PlatformStrip";
import TrackShowcase from "@/components/home/TrackShowcase";
import FeatureBand from "@/components/home/FeatureBand";
import BentoStorySection from "@/components/home/BentoStorySection";
import ScriptureQuote from "@/components/home/ScriptureQuote";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PlatformStrip />
      <TrackShowcase compact />
      <FeatureBand />
      <BentoStorySection />
      <ScriptureQuote />
    </>
  );
}
