import Hero from "@/components/hero/Hero";
import Philosophy from "@/components/philosophy/Philosophy";
import MachineSection from "@/components/machine/MachineSection";
import ModelsSection from "@/components/models/ModelsSection";
import PerformanceSection from "@/components/performance/PerformanceSection";
import DesignSection from "@/components/design/DesignSection";
import StatementSection from "@/components/statement/StatementSection";
import ContactSection from "@/components/contact/ContactSection";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Philosophy />
      <MachineSection />
      <ModelsSection />
      <PerformanceSection />
      <DesignSection />
      <StatementSection />
      <ContactSection />
    </main>
  );
}
