"use client";

import Image from "next/image";
import { useGsapMedia, MOTION } from "@/lib/gsap";
import { clipReveal } from "@/lib/animations";
import { cn } from "@/lib/cn";

const ORIGIN = {
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
  bottom: "inset(100% 0% 0% 0%)",
} as const;

export interface ImageRevealProps {
  src: string;
  alt: string;
  sizes: string;
  blurDataURL?: string;
  className?: string;
  priority?: boolean;
  from?: keyof typeof ORIGIN;
  shift?: number;
  cursor?: string;
  start?: string;
}

export default function ImageReveal({
  src,
  alt,
  sizes,
  blurDataURL,
  className,
  priority = false,
  from = "left",
  shift = 0,
  cursor,
  start = "top 82%",
}: ImageRevealProps) {
  const ref = useGsapMedia<HTMLDivElement>((mm, scope) => {
    mm.add(MOTION, () => {
      clipReveal(scope, { trigger: scope, start, from: ORIGIN[from], x: shift });
    });
  });

  return (
    <div
      ref={ref}
      data-cursor={cursor}
      className={cn("relative overflow-hidden bg-charcoal", className)}
    >
      <div className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder={blurDataURL ? "blur" : "empty"}
          blurDataURL={blurDataURL}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
