"use client";

import { Fragment, useMemo, type ElementType } from "react";
import { gsap, useGsapMedia, MOTION } from "@/lib/gsap";
import { EASE } from "@/lib/animations";

type RevealMode = "color" | "mask";
type SplitMode = "line" | "word" | "char";

export interface RevealTextProps {
  text: string;
  mode?: RevealMode;
  split?: SplitMode;
  as?: ElementType;
  className?: string;
  play?: "scroll" | "load";
  triggerSelector?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  stagger?: number;
  delay?: number;
  y?: number;
}

export default function RevealText({
  text,
  mode = "mask",
  split = "line",
  as: Tag = "span",
  className,
  play = "scroll",
  triggerSelector,
  start = "top 80%",
  end = "bottom 45%",
  scrub = false,
  stagger,
  delay = 0,
  y = 0,
}: RevealTextProps) {
  const lines = useMemo(() => {
    const rows = text.split("\n");
    if (split === "line") return rows.map((row) => [row]);
    return rows.map((row) => row.split(" ").filter(Boolean));
  }, [text, split]);

  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    const nodes = gsap.utils.toArray<HTMLElement>(
      scope.querySelectorAll("[data-reveal-node]"),
    );
    if (!nodes.length) return;

    mm.add(MOTION, () => {
      const trigger =
        (triggerSelector
          ? document.querySelector<HTMLElement>(triggerSelector)
          : null) ?? scope;
      const scrollTrigger =
        play === "load"
          ? undefined
          : scrub
            ? { trigger, start, end, scrub: scrub === true ? 0.65 : scrub }
            : { trigger, start, once: true };

      if (mode === "color") {
        const styles = getComputedStyle(scope);
        const from =
          styles.getPropertyValue("--reveal-from").trim() || "rgb(180,177,171)";
        const to = styles.getPropertyValue("--reveal-to").trim() || styles.color;

        gsap.fromTo(
          nodes,
          { color: from, y },
          {
            color: to,
            y: 0,
            ease: "none",
            duration: scrub ? 1.4 : 0.9,
            delay,
            stagger: { each: stagger ?? (scrub ? 1 : 0.09), ease: "none" },
            scrollTrigger,
          },
        );
        return;
      }

      gsap.fromTo(
        nodes,
        { yPercent: 118, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.25,
          ease: EASE.expo,
          delay,
          stagger: stagger ?? 0.11,
          scrollTrigger,
        },
      );
    });
  });

  const masked = mode === "mask";

  return (
    <Tag ref={ref} className={className}>
      {lines.map((words, lineIndex) => (
        <span key={lineIndex} className="block">
          {split === "line" ? (
            <span className={masked ? "mask-line block" : "block"}>
              <span className="block" data-reveal-node="">
                {words[0]}
              </span>
            </span>
          ) : (
            words.map((word, wordIndex) => (
              <Fragment key={`${word}-${wordIndex}`}>
                <span
                  className={
                    masked ? "mask-line inline-block align-bottom" : "inline-block"
                  }
                >
                  {split === "char" ? (
                    Array.from(word).map((character, charIndex) => (
                      <span
                        key={`${character}-${charIndex}`}
                        className="inline-block"
                        data-reveal-node=""
                      >
                        {character}
                      </span>
                    ))
                  ) : (
                    <span className="inline-block" data-reveal-node="">
                      {word}
                    </span>
                  )}
                </span>
                {wordIndex < words.length - 1 ? " " : null}
              </Fragment>
            ))
          )}
        </span>
      ))}
    </Tag>
  );
}
