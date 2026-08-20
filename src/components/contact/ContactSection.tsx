"use client";

import RevealText from "@/components/ui/RevealText";
import SectionLabel from "@/components/ui/SectionLabel";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import Footer from "@/components/layout/Footer";
import { contact } from "@/data/site";

export default function ContactSection() {
  return (
    <section id="contact" className="relative bg-ivory text-ink">
      <div className="shell pt-[16vh] pb-[10vh]">
        <SectionLabel
          label={contact.label}
          meta="Commissions 2026"
          className="border-ink/15"
        />

        <RevealText
          as="h2"
          text={contact.headline.join("\n")}
          mode="mask"
          split="line"
          className="display mt-14 text-[clamp(1.9rem,9.6vw,10rem)]"
        />

        <div className="mt-20 grid gap-14 lg:grid-cols-12 lg:items-start">
          <p className="body-copy max-w-md text-steel lg:col-span-5">
            {contact.copy}
          </p>

          <div className="lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end">
            <MagneticButton href={contact.cta.href} className="text-ink">
              {contact.cta.label}
              <span aria-hidden>&rarr;</span>
            </MagneticButton>
          </div>
        </div>

        <Reveal
          as="dl"
          start="top 88%"
          className="mt-24 grid gap-10 border-t border-ink/12 pt-8 sm:grid-cols-3"
        >
          {contact.details.map((detail) => (
            <div key={detail.id} className="flex flex-col gap-3">
              <dt className="eyebrow text-ink/40">{detail.label}</dt>
              <dd className="body-copy">{detail.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>

      <Footer />
    </section>
  );
}
