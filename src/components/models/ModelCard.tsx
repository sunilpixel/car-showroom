"use client";

import type { CSSProperties } from "react";
import ImageReveal from "@/components/ui/ImageReveal";
import RevealText from "@/components/ui/RevealText";
import { cn } from "@/lib/cn";
import type { Model } from "@/data/models";

export interface ModelCardProps {
  model: Model;
  index: number;
  total: number;
}

export default function ModelCard({ model, index, total }: ModelCardProps) {
  const light = model.tone === "light";

  return (
    <article
      data-model-card=""
      style={{ "--i": index } as CSSProperties}
      className={cn(
        "sticky top-[calc(var(--i)*1rem)] h-[calc(100svh-var(--i)*1rem)] overflow-hidden md:top-[calc(var(--i)*2rem)] md:h-[calc(100svh-var(--i)*2rem)]",
        light ? "bg-ivory text-ink" : "bg-charcoal text-ivory",
      )}
    >
      <div
        data-card-inner=""
        className="flex h-full flex-col will-change-transform lg:grid lg:grid-cols-12"
      >
        <div className="relative h-[40svh] w-full shrink-0 lg:order-1 lg:col-span-7 lg:h-full">
          <ImageReveal
            src={model.image}
            alt={model.imageAlt}
            blurDataURL={model.blurDataURL}
            sizes="(max-width: 1024px) 100vw, 58vw"
            cursor="View"
            from={index % 2 === 0 ? "left" : "right"}
            shift={index % 2 === 0 ? -40 : 40}
            className="h-full w-full"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-7 px-[var(--shell)] pt-7 pb-8 lg:order-2 lg:col-span-5 lg:py-[var(--shell)] lg:pt-[calc(var(--shell)+3rem)]">
          <div
            className={cn(
              "flex items-baseline justify-between border-t pt-4",
              light ? "border-ink/15" : "border-ivory/15",
            )}
          >
            <span className="eyebrow opacity-55">
              {model.index} / {String(total).padStart(2, "0")}
            </span>
            <span className="eyebrow opacity-35">{model.tagline}</span>
          </div>

          <div>
            <RevealText
              as="h3"
              text={model.name}
              mode="mask"
              split="word"
              className="display text-[clamp(2.5rem,6.5vw,5rem)]"
            />
            <p
              className={cn(
                "body-copy mt-6 max-w-sm",
                light ? "text-steel" : "text-smoke",
              )}
            >
              {model.description}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <dl
              className={cn(
                "grid grid-cols-3 gap-4 border-t pt-5",
                light ? "border-ink/15" : "border-ivory/15",
              )}
            >
              {model.specs.map((spec) => (
                <div key={spec.id} className="flex flex-col gap-2">
                  <dt className="eyebrow opacity-45">{spec.label}</dt>
                  <dd className="font-display text-lg tracking-tight">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#contact"
              data-cursor="Open"
              className="group inline-flex items-center gap-4"
            >
              <span className="eyebrow">Explore {model.name}</span>
              <span
                aria-hidden
                className={cn(
                  "block h-px w-10 origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-150",
                  light ? "bg-ink/40" : "bg-ivory/40",
                )}
              />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
