import { useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "./use-isomorphic-layout-effect";

gsap.registerPlugin(ScrollTrigger);

gsap.defaults({ ease: "power3.out", duration: 1 });
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";
export const DESKTOP = `${MOTION} and (min-width: 1024px)`;
export const BELOW_DESKTOP = `${MOTION} and (max-width: 1023px)`;

export type MediaSetup<T extends HTMLElement> = (
  mm: gsap.MatchMedia,
  scope: T,
) => void;

export function useGsapMedia<T extends HTMLElement>(
  setup: MediaSetup<T>,
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useIsomorphicLayoutEffect(() => {
    const scope = ref.current;
    if (!scope) return;

    const mm = gsap.matchMedia(scope);
    setup(mm, scope);

    return () => {
      mm.revert();
    };
  }, []);

  return ref;
}

export { gsap, ScrollTrigger };
