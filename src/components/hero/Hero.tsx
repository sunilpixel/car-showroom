"use client";

import Image from "next/image";
import { gsap, useGsapMedia, MOTION, REDUCED } from "@/lib/gsap";
import { INTRO } from "@/lib/animations";
import { scrollToSection } from "@/lib/smooth-scroll";
import RevealText from "@/components/ui/RevealText";
import { brand, hero } from "@/data/site";

export default function Hero() {
  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    const frame = scope.querySelector<HTMLElement>("[data-hero-frame]");
    const items = scope.querySelectorAll("[data-intro]");

    mm.add(MOTION, () => {
      const timeline = gsap.timeline();

      if (frame) {
        timeline
          .fromTo(
            frame,
            { scale: 1.12, filter: "blur(14px)" },
            {
              scale: 1,
              filter: "blur(0px)",
              duration: 2.6,
              ease: "power3.out",
              onComplete: () => gsap.set(frame, { clearProps: "filter" }),
            },
            INTRO.image,
          )
          .fromTo(
            frame,
            { opacity: 0.35 },
            { opacity: 1, duration: 1.8, ease: "power2.out" },
            INTRO.image,
          );
      }

      timeline.to(
        items,
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.18,
          ease: "power3.out",
          startAt: { y: 18 },
        },
        INTRO.support,
      );

      if (frame) {
        gsap.to(frame, {
          yPercent: 12,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
    });

    mm.add(REDUCED, () => {
      gsap.set(items, { opacity: 1, y: 0 });
    });
  });

  return (
    <section
      id="top"
      ref={ref}
      className="hero-intro relative isolate flex min-h-svh flex-col overflow-hidden bg-ink"
    >
      <div data-hero-frame className="absolute inset-0 will-change-transform">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={hero.image.blurDataURL}
          className="object-cover object-[62%_center] md:object-center"
        />
      </div>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/5 to-ink/90"
      />

      <div className="shell relative z-10 flex min-h-svh flex-col justify-end pt-32 pb-[clamp(1.5rem,3.5vw,2.75rem)]">
        <RevealText
          as="h1"
          text={hero.headline.join("\n")}
          mode="mask"
          split="line"
          play="load"
          delay={INTRO.headline}
          stagger={INTRO.line}
          className="display text-[clamp(2.4rem,12vw,13rem)] text-ivory"
        />

        <div className="mt-[clamp(2rem,5vh,3.5rem)] grid gap-7 border-t border-ivory/15 pt-6 md:grid-cols-12 md:gap-6">
          <span data-intro="" className="eyebrow text-ivory/45 md:col-span-3">
            {brand.origin}
          </span>
          <span
            data-intro=""
            className="eyebrow hidden text-ivory/45 md:col-span-2 md:block"
          >
            {brand.series}
          </span>

          <p
            data-intro=""
            className="body-copy max-w-sm text-bone/70 md:col-span-4 md:col-start-6"
          >
            {hero.support}
          </p>

          <a
            data-intro=""
            href={hero.cta.href}
            data-cursor="Explore"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection(hero.cta.href);
            }}
            className="group inline-flex items-center gap-4 text-ivory md:col-span-3 md:col-start-10 md:justify-self-end"
          >
            <span className="eyebrow">{hero.cta.label}</span>
            <span
              aria-hidden
              className="block h-px w-12 origin-left bg-ivory/50 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-150"
            />
          </a>
        </div>
      </div>

    </section>
  );
}
