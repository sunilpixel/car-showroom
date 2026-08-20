"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { gsap, useGsapMedia, MOTION, REDUCED } from "@/lib/gsap";
import { INTRO } from "@/lib/animations";
import { lockScroll, scrollToSection } from "@/lib/smooth-scroll";
import { brand } from "@/data/site";
import { contactAction, navigationItems } from "@/data/navigation";
import { cn } from "@/lib/cn";

export default function Navbar() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const ref = useGsapMedia<HTMLElement>((mm, scope) => {
    const items = scope.querySelectorAll("[data-intro]");

    mm.add(MOTION, () => {
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        delay: INTRO.nav,
        stagger: 0.06,
        ease: "power3.out",
        startAt: { y: 10 },
      });
    });

    mm.add(REDUCED, () => {
      gsap.set(items, { opacity: 1, y: 0 });
    });
  });

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const links = panel.querySelectorAll("[data-menu-link]");
    const timeline = gsap.timeline();

    if (open) {
      timeline
        .set(panel, { pointerEvents: "auto" })
        .to(panel, { autoAlpha: 1, duration: 0.5, ease: "power3.out" })
        .fromTo(
          links,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.06,
            ease: "expo.out",
          },
          "-=0.25",
        );
    } else {
      timeline
        .to(panel, { autoAlpha: 0, duration: 0.35, ease: "power2.inOut" })
        .set(panel, { pointerEvents: "none" });
    }

    lockScroll(open);
    return () => {
      timeline.kill();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navigate = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    setOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        ref={ref}
        className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference"
      >
        <div
          className={cn(
            "shell flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            compact ? "py-4" : "py-7",
          )}
        >
          <a
            href="#top"
            data-intro=""
            onClick={navigate("#top")}
            className={cn(
              "display leading-none transition-all duration-700",
              compact ? "text-[0.95rem]" : "text-[1.15rem]",
            )}
            style={{ letterSpacing: "0.4em" }}
          >
            {brand.name}
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-9 lg:gap-12">
              {navigationItems.map((item) => (
                <li key={item.id} data-intro="">
                  <a
                    href={item.href}
                    onClick={navigate(item.href)}
                    className="eyebrow opacity-70 transition-opacity duration-400 hover:opacity-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-8" data-intro="">
            <a
              href={contactAction.href}
              onClick={navigate(contactAction.href)}
              className="eyebrow hidden md:inline-block"
            >
              {contactAction.label}
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="eyebrow md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        ref={panelRef}
        aria-hidden={!open}
        className="invisible fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-16 opacity-0 md:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-2">
            {[...navigationItems, contactAction].map((item) => (
              <li key={item.id} className="mask-line">
                <a
                  data-menu-link=""
                  href={item.href}
                  onClick={navigate(item.href)}
                  className="display block text-[clamp(2rem,10.5vw,3.5rem)] text-ivory"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
