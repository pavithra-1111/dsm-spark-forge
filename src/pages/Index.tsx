import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustSection } from "@/components/home/TrustSection";
import { TransformationSection } from "@/components/home/TransformationSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { WhyDSMSection } from "@/components/home/WhyDSMSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { AIWorkflowsSection } from "@/components/home/AIWorkflowsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { CommunitySection } from "@/components/home/CommunitySection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <TransformationSection />
      <ProgramsSection />
      <WhyDSMSection />
      <TestimonialsSection />
      <AIWorkflowsSection />
      <AboutSection />
      <CommunitySection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
