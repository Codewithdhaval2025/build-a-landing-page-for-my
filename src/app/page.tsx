import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CoreCapabilities } from "@/components/CoreCapabilities";
import { UnifiedRevenueSection } from "@/components/UnifiedRevenueSection";
import { WorkflowSecuritySection } from "@/components/WorkflowSecuritySection";
import { DemoCtaSection } from "@/components/DemoCtaSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CoreCapabilities />
        <UnifiedRevenueSection />
        <WorkflowSecuritySection />
        <DemoCtaSection />
      </main>
      <Footer />
    </div>
  );
}
