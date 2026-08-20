"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const supported = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
    );
    const root = rootRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!supported.matches || !root || !ring || !label) return;

    const moveX = gsap.quickTo(root, "x", { duration: 0.4, ease: "power3.out" });
    const moveY = gsap.quickTo(root, "y", { duration: 0.4, ease: "power3.out" });
    let revealed = false;

    const onMove = (event: PointerEvent) => {
      if (!revealed) {
        revealed = true;
        gsap.to(root, { autoAlpha: 1, duration: 0.5 });
      }
      moveX(event.clientX);
      moveY(event.clientY);
    };

    const onOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button",
      );
      const text = target?.dataset.cursor ?? "";

      label.textContent = text;
      gsap.to(ring, {
        scale: text ? 2.9 : target ? 1.75 : 1,
        borderColor: text ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.75)",
        duration: 0.55,
        ease: "power3.out",
      });
      gsap.to(label, { autoAlpha: text ? 1 : 0, duration: 0.35 });
    };

    const onLeave = () => gsap.to(root, { autoAlpha: 0, duration: 0.3 });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[80] hidden opacity-0 mix-blend-difference will-change-transform lg:block [@media(pointer:coarse)]:!hidden"
    >
      <div
        ref={ringRef}
        className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/75"
      />
      <span
        ref={labelRef}
        className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[9px] tracking-[0.24em] whitespace-nowrap text-white uppercase opacity-0"
      />
    </div>
  );
}
