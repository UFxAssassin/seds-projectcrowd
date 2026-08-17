import { CTASection } from "@/components/CTASection";
import { FeatureSection } from "@/components/FeatureSection";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ImpactStats } from "@/components/ImpactStats";
import { MissionPipeline } from "@/components/MissionPipeline";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ImpactStats />
        <FeaturedProjects />
        <MissionPipeline />
        <FeatureSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
