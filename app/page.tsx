import { AboutSection } from "@/components/ukdrive/about-section";
import { AppShowcaseSection } from "@/components/ukdrive/app-showcase-section";
import { ContactSection } from "@/components/ukdrive/contact-section";
import { CtaFooterSection } from "@/components/ukdrive/cta-footer-section";
import { FeaturesSection } from "@/components/ukdrive/features-section";
import { HeroSection } from "@/components/ukdrive/hero-section";
import { HowItWorksSection } from "@/components/ukdrive/how-it-works-section";
import { Navbar } from "@/components/ukdrive/navbar";
import { StatsTrustSection } from "@/components/ukdrive/stats-trust-section";

export default function Home() {
  return (
    <main className="relative isolate flex flex-col overflow-hidden bg-white text-[#111827]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_4%,rgba(243,109,20,0.16),transparent_34%),radial-gradient(circle_at_86%_14%,rgba(243,109,20,0.12),transparent_30%),linear-gradient(to_bottom,#FFFFFF,#FFF8F3_50%,#FFFFFF)]" />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <AppShowcaseSection />
      <HowItWorksSection />
      <StatsTrustSection />
      <ContactSection />
      <CtaFooterSection />
    </main>
  );
}
