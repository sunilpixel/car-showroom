"use client";

import Image from "next/image";
import { gsap, useGsapMedia, MOTION } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";
import { statement } from "@/data/site";

export default function StatementSection() {
  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    mm.add(MOTION, () => {
      const type = scope.querySelector<HTMLElement>("[data-statement]");
      const frame = scope.querySelector<HTMLElement>("[data-statement-image]");
      const inner = scope.querySelector<HTMLElement>("[data-statement-inner]");
      if (!type || !frame || !inner) return;

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
        },
      });

      timeline
        .fromTo(
          type,
          { scale: 0.36, yPercent: 8 },
          { scale: 1, yPercent: 0, duration: 2.2, ease: "power1.inOut" },
          0,
        )
        .fromTo(frame, { opacity: 0 }, { opacity: 1, duration: 1.4 }, 1.5)
        .fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 3 }, 1.2)
        .to(type, { yPercent: -6, duration: 1.2 }, 2.6);
    });
  });

  return (
    <section
      id="statement"
      ref={ref}
      className="relative bg-ink text-ivory [--reveal-from:rgba(241,238,232,0.22)] [--reveal-to:#f1eee8]"
    >
      <div className="h-[280vh] md:h-[360vh]">
        <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
          <div data-statement-image="" className="absolute inset-0 opacity-0">
            <div
              data-statement-inner=""
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={statement.image.src}
                alt={statement.image.alt}
                fill
                sizes="100vw"
                placeholder="blur"
                blurDataURL={statement.image.blurDataURL}
                className="object-cover"
              />
            </div>
            <div aria-hidden className="absolute inset-0 bg-ink/55" />
          </div>

          <div
            data-statement=""
            className="relative z-10 w-full will-change-transform"
          >
            <RevealText
              as="h2"
              text={`${statement.words[0]} ${statement.words[1]}\n${statement.words[2]} ${statement.words[3]}`}
              mode="color"
              split="word"
              scrub
              stagger={0.9}
              triggerSelector="#statement"
              start="top top"
              end="70% top"
              className="display text-center text-[clamp(2.75rem,12vw,12rem)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
