import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { IntegrationsSection } from "@/components/landing/integrations-section";
import { CodeSection } from "@/components/landing/code-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { Footer } from "@/components/landing/footer";
import { LiveNotificationWidget } from "@/components/landing/live-notification-widget";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <section id="features">
          <FeaturesSection />
        </section>
        <section id="integrations">
          <IntegrationsSection />
        </section>
        <section id="docs">
          <CodeSection />
        </section>
        <section id="pricing">
          <PricingSection />
        </section>
      </main>
      <Footer />
      <LiveNotificationWidget />
    </div>
  );
}
