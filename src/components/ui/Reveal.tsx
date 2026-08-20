"use client";

import type { ElementType, ReactNode } from "react";
import { useGsapMedia, MOTION } from "@/lib/gsap";
import { revealUp } from "@/lib/animations";

export interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  start?: string;
  stagger?: number;
  y?: number;
}

export default function Reveal({
  children,
  as: Tag = "div",
  className,
  start,
  stagger,
  y,
}: RevealProps) {
  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    mm.add(MOTION, () => {
      revealUp(Array.from(scope.children), { trigger: scope, start, stagger, y });
    });
  });

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
