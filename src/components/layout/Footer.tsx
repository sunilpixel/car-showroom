"use client";

import type { MouseEvent } from "react";
import { footerColumns } from "@/data/navigation";
import { scrollToSection } from "@/lib/smooth-scroll";
import { brand } from "@/data/site";

export default function Footer() {
  const navigate = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className="bg-ink text-ivory">
      <div className="shell py-[8vh]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="display text-2xl" style={{ letterSpacing: "0.4em" }}>
              {brand.name}
            </p>
            <p className="eyebrow mt-5 text-ivory/40">{brand.origin}</p>
          </div>

          {footerColumns.map((column) => (
            <nav
              key={column.id}
              aria-label={column.title}
              className="md:col-span-2 md:col-start-auto"
            >
              <p className="eyebrow text-ivory/35">{column.title}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={navigate(link.href)}
                      className="body-copy text-ivory/65 transition-colors duration-500 hover:text-ivory"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-ivory/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="eyebrow text-ivory/35">
            &copy; {new Date().getFullYear()} Apex Motori — Fictional marque
          </span>
          <span className="eyebrow text-ivory/35">Built without compromise</span>
        </div>
      </div>
    </footer>
  );
}
