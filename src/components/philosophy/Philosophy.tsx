"use client";

import { gsap, useGsapMedia, MOTION } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";
import SectionLabel from "@/components/ui/SectionLabel";
import { philosophy } from "@/data/site";

const [opening, closing] = philosophy.statements;

export default function Philosophy() {
  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    mm.add(MOTION, () => {
      const aside = scope.querySelector("[data-aside]");
      if (!aside) return;

      gsap.fromTo(
        aside,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top top",
            end: "28% top",
            scrub: 0.6,
          },
        },
      );
    });
  });

  return (
    <section
      id="story"
      ref={ref}
      className="relative bg-ivory text-ink [--reveal-from:#c2beb6] [--reveal-to:#0b0b0d]"
    >
      <div className="h-[260vh] md:h-[340vh]">
        <div className="sticky top-0 flex h-svh flex-col justify-between overflow-hidden pt-[calc(var(--shell)+3rem)] pb-[var(--shell)]">
          <div className="shell">
            <SectionLabel
              label={philosophy.label}
              meta="Modena"
              className="border-ink/15"
            />
          </div>

          <div className="shell flex flex-1 flex-col justify-center gap-[5vh]">
            <RevealText
              as="h2"
              text={opening.join("\n")}
              mode="color"
              split="word"
              scrub
              triggerSelector="#story"
              start="top top"
              end="46% top"
              className="display text-[clamp(2.5rem,10.5vw,11rem)]"
            />

            <RevealText
              as="p"
              text={closing.join("\n")}
              mode="color"
              split="word"
              scrub
              triggerSelector="#story"
              start="52% top"
              end="88% top"
              className="display self-end text-right text-[clamp(2rem,7.5vw,8rem)]"
            />
          </div>

          <p
            data-aside=""
            className="shell body-copy max-w-md text-steel md:ml-auto md:text-right"
          >
            {philosophy.aside}
          </p>
        </div>
      </div>
    </section>
  );
}
