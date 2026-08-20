"use client";

import { gsap, useGsapMedia, MOTION } from "@/lib/gsap";
import { revealUp } from "@/lib/animations";
import type { PerformanceStat as Stat } from "@/data/performance";

export interface PerformanceStatProps {
  stat: Stat;
  index: number;
}

export default function PerformanceStat({ stat, index }: PerformanceStatProps) {
  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    const number = scope.querySelector<HTMLElement>("[data-number]");
    const unit = scope.querySelector<HTMLElement>("[data-unit]");
    const meta = scope.querySelectorAll("[data-meta]");
    if (!number) return;

    const target = Number.parseFloat(stat.value);
    const decimals = (stat.value.split(".")[1] ?? "").length;

    mm.add(MOTION, () => {
      const counter = { value: 0 };
      number.textContent = counter.value.toFixed(decimals);

      gsap.to(counter, {
        value: target,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          number.textContent = counter.value.toFixed(decimals);
        },
        scrollTrigger: { trigger: scope, start: "top 72%", once: true },
      });

      gsap.fromTo(
        number,
        { yPercent: 12 },
        {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        },
      );

      if (unit) {
        gsap.fromTo(
          unit,
          { scale: 0.72, opacity: 0, transformOrigin: "left bottom" },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scope,
              start: "top 78%",
              end: "top 38%",
              scrub: 0.7,
            },
          },
        );
      }

      revealUp(meta, { trigger: scope, start: "top 68%", y: 24, stagger: 0.12 });
    });
  });

  return (
    <article
      ref={ref}
      className="grid min-h-[70svh] items-center gap-8 border-t border-ink/12 py-[7vh] lg:grid-cols-12 lg:gap-6"
    >
      <div className="lg:col-span-7">
        <div className="flex items-end gap-[0.35em]">
          <span
            data-number=""
            className="display block text-[clamp(4.5rem,20vw,17rem)] leading-[0.78] tabular-nums"
          >
            {stat.value}
          </span>
          <span
            data-unit=""
            className="eyebrow mb-[0.9em] block text-signal"
          >
            {stat.unit}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-5 lg:col-span-4 lg:col-start-9">
        <span data-meta="" className="eyebrow text-ink/40">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p data-meta="" className="display text-2xl md:text-3xl">
          {stat.label}
        </p>
        <p data-meta="" className="body-copy max-w-xs text-steel">
          {stat.note}
        </p>
      </div>
    </article>
  );
}
