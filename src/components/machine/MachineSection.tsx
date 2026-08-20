"use client";

import Image from "next/image";
import { gsap, useGsapMedia, DESKTOP, BELOW_DESKTOP } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";
import SectionLabel from "@/components/ui/SectionLabel";
import { machine } from "@/data/site";

export default function MachineSection() {
  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    mm.add(
      { isDesktop: DESKTOP, isCompact: BELOW_DESKTOP },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };
        const frame = scope.querySelector<HTMLElement>("[data-frame]");
        const crop = scope.querySelector<HTMLElement>("[data-crop]");
        const stages = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll("[data-stage]"),
        );
        const headline = scope.querySelector<HTMLElement>("[data-headline]");
        if (!frame || !crop) return;

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: scope,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          },
        });

        timeline
          .to(frame, { scale: 1.1, duration: 1 }, 0.2)
          .to(
            frame,
            { xPercent: isDesktop ? -46 : -14, duration: 1.2, ease: "power2.inOut" },
            1.3,
          )
          .to(crop, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1 }, 2.5)
          .to(
            frame,
            { yPercent: -18, scale: 0.7, duration: 1 },
            3.6,
          );

        if (headline) {
          timeline.to(
            headline,
            { yPercent: isDesktop ? -6 : -4, opacity: 1, duration: 2.4 },
            1.4,
          );
        }

        stages.forEach((stage, index) => {
          const at = 0.6 + index * 1.35;
          timeline.fromTo(
            stage,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5 },
            at,
          );
          if (index < stages.length - 1) {
            timeline.to(stage, { opacity: 0, y: -20, duration: 0.5 }, at + 1.05);
          }
        });
      },
    );
  });

  return (
    <section id="machine" ref={ref} className="relative bg-ink text-ivory">
      <div className="h-[320vh] md:h-[420vh]">
        <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-[calc(var(--shell)+3rem)] pb-[var(--shell)]">
          <div className="shell">
            <SectionLabel
              label={machine.label}
              meta="Assembly — Bay 04"
              className="border-ivory/15"
            />
          </div>

          <div className="relative flex flex-1 items-center justify-center">
            <div
              data-headline=""
              className="shell pointer-events-none absolute inset-0 flex items-center opacity-70"
            >
              <RevealText
                as="h2"
                text={machine.headline.join("\n")}
                mode="mask"
                split="line"
                className="display text-[clamp(2rem,12.4vw,12rem)] text-ivory/85"
              />
            </div>

            <div
              data-frame=""
              data-cursor="View"
              className="relative aspect-4/5 w-[min(64vw,16rem)] overflow-hidden will-change-transform md:h-[min(62vh,34rem)] md:w-auto"
            >
              <Image
                src={machine.image.src}
                alt={machine.image.alt}
                fill
                sizes="(max-width: 768px) 64vw, 34rem"
                placeholder="blur"
                blurDataURL={machine.image.blurDataURL}
                className="object-cover"
              />
              <div
                data-crop=""
                aria-hidden
                className="absolute inset-0 [clip-path:inset(100%_0%_0%_0%)]"
              >
                <Image
                  src={machine.image.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 64vw, 34rem"
                  className="scale-[1.85] object-cover object-[64%_38%]"
                />
              </div>
            </div>
          </div>

          <div className="shell relative mt-8 h-24 md:h-20">
            {machine.stages.map((stage) => (
              <div
                key={stage.id}
                data-stage=""
                className="absolute inset-x-[var(--shell)] top-0 flex max-w-xl flex-col gap-2 opacity-0 md:flex-row md:items-baseline md:gap-8"
              >
                <span className="eyebrow text-signal">{stage.index}</span>
                <div>
                  <p className="eyebrow mb-2 text-ivory/70">{stage.title}</p>
                  <p className="body-copy text-smoke">{stage.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
