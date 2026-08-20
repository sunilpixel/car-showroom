import { gsap } from "./gsap";

export const EASE = {
  out: "power3.out",
  expo: "expo.out",
} as const;

export const INTRO = {
  image: 0,
  nav: 0.55,
  headline: 0.75,
  line: 0.11,
  support: 1.5,
} as const;

interface RevealOptions {
  trigger?: Element | null;
  start?: string;
  y?: number;
  stagger?: number;
  duration?: number;
}

export function revealUp(targets: gsap.TweenTarget, options: RevealOptions = {}) {
  const { trigger, start = "top 82%", y = 28, stagger = 0.1, duration = 1.1 } = options;

  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    stagger,
    ease: EASE.out,
    scrollTrigger: trigger ? { trigger, start, once: true } : undefined,
  });
}

interface ClipOptions {
  trigger?: Element | null;
  start?: string;
  from?: string;
  duration?: number;
  x?: number;
  scale?: number;
}

export function clipReveal(targets: gsap.TweenTarget, options: ClipOptions = {}) {
  const {
    trigger,
    start = "top 78%",
    from = "inset(0% 100% 0% 0%)",
    duration = 1.5,
    x = 0,
    scale = 1.14,
  } = options;

  const timeline = gsap.timeline({
    defaults: { ease: EASE.expo },
    scrollTrigger: trigger ? { trigger, start, once: true } : undefined,
  });

  timeline
    .fromTo(
      targets,
      { clipPath: from, x },
      { clipPath: "inset(0% 0% 0% 0%)", x: 0, duration },
      0,
    )
    .fromTo(
      gsap.utils.toArray<Element>(targets).map((node) => node.firstElementChild),
      { scale },
      { scale: 1, duration: duration + 0.4 },
      0,
    );

  return timeline;
}
