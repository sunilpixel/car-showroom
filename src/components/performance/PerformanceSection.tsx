import RevealText from "@/components/ui/RevealText";
import SectionLabel from "@/components/ui/SectionLabel";
import PerformanceStat from "./PerformanceStat";
import { performanceStats } from "@/data/performance";
import { performance } from "@/data/site";

export default function PerformanceSection() {
  return (
    <section
      id="performance"
      className="relative bg-ivory text-ink [--reveal-from:#cbc7bf] [--reveal-to:#0b0b0d]"
    >
      <div className="shell pt-[16vh] pb-[6vh]">
        <SectionLabel
          label={performance.label}
          meta="Verified figures"
          className="border-ink/15"
        />

        <RevealText
          as="h2"
          text={performance.word}
          mode="color"
          split="char"
          scrub
          stagger={0.55}
          triggerSelector="#performance"
          start="top 88%"
          end="top 12%"
          className="display mt-12 text-[clamp(1.75rem,10.5vw,11.5rem)]"
        />

        <p className="body-copy mt-10 max-w-md text-steel md:ml-auto md:text-right">
          {performance.headline}
        </p>
      </div>

      <div className="shell pb-[10vh]">
        {performanceStats.map((stat, index) => (
          <PerformanceStat key={stat.id} stat={stat} index={index} />
        ))}
      </div>
    </section>
  );
}
