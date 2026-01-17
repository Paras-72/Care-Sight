import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustSection } from "@/components/TrustSection";
import { ComparisonDemo } from "@/components/ComparisonDemo";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans selection:bg-teal-100 selection:text-teal-900">
      <Navbar />
      <Hero />
      <TrustSection />
      <ComparisonDemo />
      <HowItWorks />
      <ContactSection />
      <Footer />
    </main>
  );
}
