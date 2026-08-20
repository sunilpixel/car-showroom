"use client";

import { Fragment } from "react";
import { gsap, useGsapMedia, MOTION } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";
import SectionLabel from "@/components/ui/SectionLabel";
import ModelCard from "./ModelCard";
import { models } from "@/data/models";
import { modelsSection } from "@/data/site";

export default function ModelsSection() {
  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    mm.add(MOTION, () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        scope.querySelectorAll("[data-model-card]"),
      );

      cards.forEach((card, index) => {
        const next = cards[index + 1];
        const inner = card.querySelector<HTMLElement>("[data-card-inner]");
        if (!next || !inner) return;

        gsap.to(inner, {
          scale: 0.93,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            end: "top top",
            scrub: 0.6,
          },
        });
      });
    });
  });

  return (
    <section id="models" ref={ref} className="relative bg-ink text-ivory">
      <div className="shell pt-[18vh] pb-[16vh]">
        <SectionLabel
          label={modelsSection.label}
          meta={`${models.length} machines`}
          className="border-ivory/15"
        />
        <RevealText
          as="h2"
          text={modelsSection.headline}
          mode="mask"
          split="word"
          className="display mt-10 max-w-[14ch] text-[clamp(2.25rem,6.5vw,6.5rem)]"
        />
      </div>

      <div className="relative">
        {models.map((model, index) => (
          <Fragment key={model.id}>
            <ModelCard model={model} index={index} total={models.length} />
            {index < models.length - 1 ? (
              <div aria-hidden className="h-[55svh] md:h-[70svh]" />
            ) : null}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
