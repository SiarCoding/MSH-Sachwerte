"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Eyebrow } from "@/components/Eyebrow";
import { PillButton } from "@/components/PillButton";

/**
 * Hero — background video with parallax + navy overlays (unchanged from the clone).
 * Content (bottom-aligned): gold kicker, H1, subline, CTA row
 * (primary pill "Investment-Check starten" + outline link "Aktuelle Projekte ansehen").
 */

export function HeroSection() {
  const { scrollY } = useScroll();
  const videoY = useTransform(scrollY, (v) => v * 0.1);

  return (
    <section className="relative flex h-[97vh] w-full items-center justify-center bg-ink tablet:h-screen">
      <div className="relative flex h-full w-full flex-col items-center justify-end overflow-clip px-[15px] pt-[100px] tablet:px-10 tablet:pt-[140px]">
        {/* Background video + overlays */}
        <div className="absolute inset-0 z-[1] overflow-clip">
          <motion.div className="absolute inset-0 z-[1]" style={{ y: videoY }}>
            <video
              src="/videos/hero.mp4"
              poster="/images/video-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              className="size-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 z-[1] bg-ink opacity-40 mix-blend-darken" />
          <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,#0B1F36_0%,rgba(11,31,54,0)_50%)] mix-blend-darken" />
          <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(11,31,54,0)_62%,#0B1F36_100%)] mix-blend-darken" />
        </div>

        {/* Text container */}
        <div className="relative z-[1] flex w-full max-w-[1340px] flex-col items-start justify-end gap-[56px] px-4 pb-5 tablet:gap-[100px] desktop:pr-0 desktop:pb-[44px] desktop:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_89.591%)]"
          />

          <div className="flex w-full flex-col items-start gap-4 desktop:gap-5">
            <Eyebrow>Denkmal · Neubau &amp; QNG · Bestand</Eyebrow>
            <h1 className="w-full font-serif text-[48px] leading-[46.08px] font-light tracking-[-2.4px] text-balance text-white tablet:max-w-[700px] tablet:text-[80px] tablet:leading-[73.6px] tablet:tracking-[-4px] desktop:max-w-[1120px] desktop:text-[104px] desktop:leading-[95.68px] desktop:tracking-[-5.2px]">
              Aus gutem Einkommen bleibende Werte machen.
            </h1>
          </div>

          <div className="flex w-full flex-col items-start gap-8">
            <p className="w-full font-sans text-balance text-[17px] leading-[22.95px] tracking-[-0.34px] text-white tablet:w-[640px] tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
              Ausgewählte Kapitalanlageimmobilien in Denkmal, Neubau &amp; QNG und Bestand – persönlich
              analysiert, strukturiert finanziert und langfristig begleitet.
            </p>

            <div className="flex w-full flex-col gap-4 tablet:w-auto tablet:flex-row tablet:flex-wrap tablet:items-center">
              <PillButton
                href="/kontakt"
                label="Investment-Check starten"
                variant="dark"
                className="w-full tablet:w-auto tablet:min-w-[310px]"
              />
              <Link
                href="/projekte"
                className="flex h-[46px] w-full items-center justify-center rounded-[100px] border border-white/45 px-[24px] font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] whitespace-nowrap text-white transition-opacity duration-200 hover:opacity-85 tablet:w-auto"
              >
                Aktuelle Projekte ansehen
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
