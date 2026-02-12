import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { DashboardStats } from "@/components/dashboard-stats";
import { FeaturesSection } from "@/components/features-section";
import { FedchenkoHighlight } from "@/components/fedchenko-highlight";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <HeroSection />
        
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-8 space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Ключевые показатели</h2>
            <p className="text-muted-foreground">
              Статистика ледникового покрова Таджикистана в реальном времени
            </p>
          </div>
          <DashboardStats />
        </section>

        <FedchenkoHighlight />
        
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
