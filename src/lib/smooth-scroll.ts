import type Lenis from "lenis";

let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function lockScroll(locked: boolean) {
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}

export function scrollToSection(hash: string) {
  const id = hash.replace("#", "");
  const target = document.getElementById(id);
  if (!target) return;

  if (instance) {
    instance.start();
    instance.scrollTo(target, { duration: 1.4, force: true });
    return;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });
}
