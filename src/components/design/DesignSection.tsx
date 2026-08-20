"use client";

import Image from "next/image";
import { gsap, useGsapMedia, MOTION } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";
import SectionLabel from "@/components/ui/SectionLabel";
import { design } from "@/data/site";

export default function DesignSection() {
  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    mm.add(MOTION, () => {
      const frames = gsap.utils.toArray<HTMLElement>(
        scope.querySelectorAll("[data-frame]"),
      );
      const inners = gsap.utils.toArray<HTMLElement>(
        scope.querySelectorAll("[data-frame-inner]"),
      );
      const details = gsap.utils.toArray<HTMLElement>(
        scope.querySelectorAll("[data-detail]"),
      );
      const headline = scope.querySelector<HTMLElement>("[data-design-headline]");

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
        },
      });

      timeline.fromTo(inners, { scale: 1.22 }, { scale: 1, duration: 4.2 }, 0);

      frames.slice(1).forEach((frame, index) => {
        timeline.to(
          frame,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power2.inOut",
          },
          1.25 + index * 1.45,
        );
      });

      if (headline) {
        timeline.fromTo(
          headline,
          { yPercent: 6 },
          { yPercent: -10, duration: 4.2 },
          0,
        );
      }

      details.forEach((detail, index) => {
        const at = 0.35 + index * 1.45;
        timeline.fromTo(
          detail,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.5 },
          at,
        );
        if (index < details.length - 1) {
          timeline.to(detail, { opacity: 0, y: -18, duration: 0.5 }, at + 1.1);
        }
      });
    });
  });

  return (
    <section id="design" ref={ref} className="relative bg-ink text-ivory">
      <div className="h-[300vh] md:h-[400vh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="absolute inset-0">
            {design.frames.map((frame, index) => (
              <div
                key={frame.id}
                data-frame=""
                className="absolute inset-0"
                style={
                  index === 0
                    ? undefined
                    : { clipPath: "inset(100% 0% 0% 0%)" }
                }
              >
                <div data-frame-inner="" className="absolute inset-0 will-change-transform">
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    sizes="100vw"
                    placeholder="blur"
                    blurDataURL={frame.blurDataURL}
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/35 to-ink/85"
          />

          <div className="shell relative flex h-full flex-col justify-between pt-[calc(var(--shell)+3rem)] pb-[var(--shell)]">
            <SectionLabel
              label={design.label}
              meta="Form study"
              className="border-ivory/20"
            />

            <div data-design-headline="" className="will-change-transform">
              <RevealText
                as="h2"
                text={design.headline.join("\n")}
                mode="mask"
                split="line"
                className="display text-[clamp(1.9rem,8.4vw,8.5rem)]"
              />
            </div>

            <div className="relative h-28 md:h-24">
              {design.frames.map((frame) => (
                <div
                  key={frame.id}
                  data-detail=""
                  className="absolute inset-x-0 bottom-0 flex max-w-lg flex-col gap-2 opacity-0 md:flex-row md:items-baseline md:gap-8"
                >
                  <span className="eyebrow text-signal">{frame.index}</span>
                  <div>
                    <p className="eyebrow mb-2 text-ivory/70">{frame.title}</p>
                    <p className="body-copy text-bone/60">{frame.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
