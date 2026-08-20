# APEX

A single-page editorial site for APEX, a fictional premium automotive marque.
Built with the Next.js App Router, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger
and Lenis.

## Development

```bash
pnpm dev      # http://localhost:3000
pnpm build
pnpm start
```

## Structure

```
src/
  app/                     layout, page composition, design tokens
  components/
    layout/                navigation, smooth scroll, custom cursor, footer
    hero/ philosophy/ machine/ models/ performance/ design/ statement/ contact/
    ui/                    RevealText, ImageReveal, Reveal, MagneticButton, SectionLabel
  data/                    navigation, models, performance figures, copy, blur placeholders
  lib/                     gsap registration + matchMedia hook, animation utilities
public/images/             optimised WebP photography
```

## Motion

Every scroll interaction is registered through `useGsapMedia`, which scopes a
`gsap.matchMedia()` instance to the component and reverts it on unmount. Motion is
gated behind `(prefers-reduced-motion: no-preference)`; with reduced motion enabled
all content renders in its final state and no pinning or parallax runs.

Sections are pinned with CSS `position: sticky` and animated with scrubbed
ScrollTrigger timelines, so scroll position drives the story directly.

## Photography

Sourced from Pexels under the Pexels licence and re-cropped for this project.
Manufacturer marks were removed so the imagery reads as the fictional APEX marque.
# car-showroom
