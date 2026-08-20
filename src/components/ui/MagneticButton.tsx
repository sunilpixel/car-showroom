"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { gsap, useGsapMedia, MOTION } from "@/lib/gsap";
import { cn } from "@/lib/cn";

export interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
  cursor?: string;
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export default function MagneticButton({
  href,
  children,
  className,
  strength = 0.32,
  cursor = "Open",
  onNavigate,
}: MagneticButtonProps) {
  const labelRef = useRef<HTMLSpanElement>(null);

  const ref = useGsapMedia<HTMLAnchorElement>((mm, scope) => {
    mm.add(`${MOTION} and (hover: hover) and (pointer: fine)`, () => {
      const label = labelRef.current;
      const moveX = gsap.quickTo(scope, "x", { duration: 0.6, ease: "power3.out" });
      const moveY = gsap.quickTo(scope, "y", { duration: 0.6, ease: "power3.out" });
      const labelX = label
        ? gsap.quickTo(label, "x", { duration: 0.8, ease: "power3.out" })
        : null;
      const labelY = label
        ? gsap.quickTo(label, "y", { duration: 0.8, ease: "power3.out" })
        : null;

      const onMove = (event: PointerEvent) => {
        const bounds = scope.getBoundingClientRect();
        const dx = event.clientX - (bounds.left + bounds.width / 2);
        const dy = event.clientY - (bounds.top + bounds.height / 2);
        moveX(dx * strength);
        moveY(dy * strength);
        labelX?.(dx * strength * 0.35);
        labelY?.(dy * strength * 0.35);
      };

      const onLeave = () => {
        moveX(0);
        moveY(0);
        labelX?.(0);
        labelY?.(0);
      };

      scope.addEventListener("pointermove", onMove);
      scope.addEventListener("pointerleave", onLeave);

      return () => {
        scope.removeEventListener("pointermove", onMove);
        scope.removeEventListener("pointerleave", onLeave);
      };
    });
  });

  return (
    <a
      ref={ref}
      href={href}
      data-cursor={cursor}
      onClick={onNavigate}
      className={cn(
        "group inline-flex items-center gap-5 rounded-full border px-9 py-5 will-change-transform",
        "border-current/25 transition-colors duration-500 hover:border-current/60",
        className,
      )}
    >
      <span ref={labelRef} className="eyebrow inline-flex items-center gap-5">
        {children}
      </span>
    </a>
  );
}
