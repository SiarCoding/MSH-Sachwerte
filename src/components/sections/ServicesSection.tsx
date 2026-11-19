"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { Eyebrow } from "@/components/Eyebrow";
import { LongArrowIcon } from "@/components/icons";

/**
 * Services ("/ Zusammenarbeit") — dark section with 4 full-bleed hover rows.
 *
 * Extracted (desktop 1440):
 *  - Top: padding 40 40 0, container 1340 with top hairline rgba(255,255,255,.15), padding 120 0 80.
 *    Header has a 1px vertical gradient line on the left, content padded 32px. h3 Spectral 50/53 w300 ls -2.5.
 *  - Rows: a 1440x250 (padding 0 40), inner 1340 padding 50 0, gap 70, bottom hairline.
 *    Left: badge 32x32 (1px rgba(255,255,255,.5)) + 48 gap + paragraph 320 wide TASA 18/24.3.
 *    Right 761: word Spectral 130/119.6 ls -7.15 (490 cell) + 50 gap + 221 arrow cell (150x150 arrow).
 *  - Hover: image strip opacity 0 -> 1, inset 15px -> 0 (full bleed), overlay rgba(0,0,0,.7);
 *    arrow slides right 71px. Spring ≈250ms.
 *  - Tablet: no arrow, text 14/18.9, word 106px. Phone: word first, no badge, paragraph 17/22.95 @ .8 opacity.
 *
 * MSH adaptation („Vier Schritte“, 4 rows): the German words are much wider than "Buy" — measured
 * with Source Serif 4 Light, "Begleitung" is ≈584px at 130px. To keep one size for all four words:
 *  - Desktop: word 112px (≈503px) in a 520px cell, gap 20px. Arrow cell 221px/150px arrow from 1380px,
 *    100px arrow in a 150px cell at 1200–1379px so the paragraph keeps ≥280px. Slide = 47.33% (71px @150).
 *  - Tablet: word 80px (≈359px) in a 370px column, row gap 40px. Phone: word stacks above the paragraph.
 *  - Row heights are min-heights so longer German copy can never spill over the hairline.
 */

type Service = {
  number: string;
  word: string;
  text: string;
  href: string;
  image: string;
};

const SERVICES: Service[] = [
  {
    number: "1",
    word: "Analyse",
    text: "Wir analysieren Ihre Ausgangssituation: Einkommen, Liquidität, bestehendes Vermögen und Ihre Ziele.",
    href: "/kapitalanlageimmobilien",
    image: "/images/service-buy.jpg",
  },
  {
    number: "2",
    word: "Strategie",
    text: "Gemeinsam definieren wir Strategie und Finanzierungsrahmen – nachvollziehbar gerechnet und auf Ihre Situation abgestimmt.",
    href: "/kapitalanlageimmobilien",
    image: "/images/service-rent.jpg",
  },
  {
    number: "3",
    word: "Auswahl",
    text: "Wir wählen die passende Immobilie aus Denkmal, Neubau & QNG oder Bestand und prüfen Standort, Objekt und Kaufpreis.",
    href: "/kapitalanlageimmobilien",
    image: "/images/service-sell.jpg",
  },
  {
    number: "4",
    word: "Begleitung",
    text: "Kauf, Vermietung und Verwaltung koordinieren wir mit unserem Partnernetzwerk – Sie behalten einen Ansprechpartner.",
    href: "/kapitalanlageimmobilien",
    image: "/images/service-buy.jpg",
  },
];

const spring = { type: "spring", stiffness: 400, damping: 40, mass: 1 } as const;

const imageVariants: Variants = {
  rest: { opacity: 0, top: 15, bottom: 15, left: 15, right: 15, transition: spring },
  hover: { opacity: 1, top: 0, bottom: 0, left: 0, right: 0, transition: spring },
};

const arrowVariants: Variants = {
  rest: { x: 0, transition: spring },
  // 71px at the 150px arrow (original), scales with the smaller 100px arrow at 1200–1379px.
  hover: { x: "47.33%", transition: spring },
};

const MotionLink = motion.create(Link);

function ServiceRow({ service }: { service: Service }) {
  return (
    <MotionLink
      href={service.href}
      initial="rest"
      animate="rest"
      whileHover="hover"
      className="relative flex w-full justify-center overflow-clip px-[15px] tablet:min-h-[198px] tablet:px-10 desktop:min-h-[250px]"
    >
      {/* Background image strip */}
      <motion.div variants={imageVariants} className="pointer-events-none absolute z-0">
        <Image src={service.image} alt="" fill sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)]" />
      </motion.div>

      <div className="relative z-[1] flex w-full max-w-[1340px] flex-col items-start gap-4 border-b border-line-dark py-[30px] tablet:flex-row tablet:justify-center tablet:gap-10 tablet:py-[50px] desktop:gap-[70px]">
        {/* Content: badge + paragraph */}
        <div className="flex min-w-0 flex-1 items-start gap-12">
          <div className="hidden size-8 shrink-0 items-center justify-center rounded-[50px] border border-[rgba(255,255,255,0.5)] tablet:flex">
            <p className="font-sans text-[20px] leading-[26px] tracking-[-0.5px] text-white">{service.number}</p>
          </div>
          <p className="text-balance font-sans text-[17px] leading-[22.95px] tracking-[-0.34px] text-white opacity-80 tablet:w-[320px] tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] tablet:opacity-100 desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
            {service.text}
          </p>
        </div>

        {/* Right: big word + arrow */}
        <div className="order-first flex shrink-0 items-center gap-5 tablet:order-none tablet:w-[370px] desktop:w-[690px] min-[1380px]:w-[761px]">
          <h4 className="font-serif text-[60px] leading-[55.2px] font-light tracking-[-3.3px] whitespace-nowrap text-white tablet:w-full tablet:text-[80px] tablet:leading-[73.6px] tablet:tracking-[-4.4px] desktop:w-[520px] desktop:shrink-0 desktop:text-[112px] desktop:leading-[103.04px] desktop:tracking-[-6.16px]">
            {service.word}
          </h4>
          <div className="hidden h-[100px] w-[150px] shrink-0 desktop:flex min-[1380px]:h-[150px] min-[1380px]:w-[221px]">
            <motion.div variants={arrowVariants}>
              {/* Thinner stroke than the icon default to match the original's ~4px line at 150px */}
              <LongArrowIcon strokeWidth={0.7} className="size-[100px] text-white min-[1380px]:size-[150px]" />
            </motion.div>
          </div>
        </div>
      </div>
    </MotionLink>
  );
}

export function ServicesSection() {
  return (
    <section className="relative z-[1] flex w-full flex-col items-center bg-ink">
      {/* Top */}
      <div className="flex w-full justify-center pt-10 tablet:px-10">
        <div className="relative flex w-full max-w-[1340px] px-[15px] pt-[100px] pb-10 tablet:px-0 tablet:pt-[120px] tablet:pb-20">
          <div className="absolute top-0 left-0 h-px w-full bg-[rgba(255,255,255,0.15)]" />
          <div className="relative flex w-full flex-col items-start">
            <div className="absolute top-0 left-0 h-full w-px bg-[linear-gradient(rgba(255,255,255,0.25)_0%,rgba(255,255,255,0)_100%)]" />
            <div className="flex w-full flex-col gap-2.5 pl-8 tablet:w-[550px]">
              <Eyebrow>/ Zusammenarbeit</Eyebrow>
              <h3 className="text-balance font-serif text-[40px] leading-[43.2px] font-light tracking-[-2px] text-white tablet:text-[44px] tablet:leading-[47.52px] tablet:tracking-[-2.2px] desktop:text-[50px] desktop:leading-[53px] desktop:tracking-[-2.5px]">
                Vier Schritte. Ein Ansprechpartner.
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Rows */}
      <div className="flex w-full flex-col gap-10 pb-[100px] tablet:gap-0">
        {SERVICES.map((s) => (
          <ServiceRow key={s.word} service={s} />
        ))}
      </div>
    </section>
  );
}
