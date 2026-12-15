"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { DiagonalArrowIcon } from "@/components/icons";
import { MshLogo } from "@/components/MshLogo";
import { RollText } from "@/components/RollText";

/* ---------------------------------------------------------------------------
 * Data (MSH Sachwerte — docs/research/MSH_CONTENT.md)
 * ------------------------------------------------------------------------- */

type FooterLink = { label: string; href: string };

const KAPITALANLAGEN: FooterLink[] = [
  { label: "Denkmalimmobilien", href: "/denkmalimmobilien" },
  { label: "Neubau & QNG", href: "/neubau-qng" },
  { label: "Bestandsimmobilien", href: "/bestandsimmobilien" },
  { label: "Aktuelle Projekte", href: "/projekte" },
  { label: "Realisierte Projekte", href: "/realisierte-projekte" },
];

const STANDORTE: string[] = [
  "Hauptsitz: MSH Sachwerte GmbH, Lessingstraße 16, 16356 Ahrensfelde",
  "Büro Dresden: Koschützer Straße 12, 01187 Dresden",
  "Telefon: [folgt]",
  "E-Mail: [folgt]",
];

const MENUS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Navigation",
    links: [
      { label: "Kapitalanlagen", href: "/kapitalanlageimmobilien" },
      { label: "Projekte", href: "/projekte" },
      { label: "Kundenstimmen", href: "/kundenstimmen" },
      { label: "Wissen", href: "/wissen" },
      { label: "Über MSH", href: "/ueber-msh" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
  {
    title: "MSH",
    links: [
      { label: "Partner werden", href: "/partner" },
      { label: "Investment-Check", href: "/kontakt" },
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
    ],
  },
  {
    title: "Kontakt",
    links: [
      { label: "Direkt per WhatsApp", href: "#whatsapp" },
      { label: "Termin vereinbaren", href: "/kontakt" },
      { label: "LinkedIn", href: "#" },
      { label: "Instagram", href: "#" },
    ],
  },
];

/* ---------------------------------------------------------------------------
 * Shared bits
 * ------------------------------------------------------------------------- */

/** Column label: TASA 15px/20.25px ls .3px uppercase op .6 (phone 13px/17.55px ls .26px) */
function ColumnLabel({ children }: { children: string }) {
  return (
    <p className="font-sans text-[13px] leading-[17.55px] tracking-[0.26px] text-white uppercase opacity-60 tablet:text-[15px] tablet:leading-[20.25px] tablet:tracking-[0.3px]">
      {children}
    </p>
  );
}

/** Link with Framer text-roll hover. Row 26px (phone 27px): padding 4px 0 + 18px line. */
function RollLink({ href, label }: FooterLink) {
  const external = href.startsWith("http");
  return (
    <motion.a
      href={href}
      initial="rest"
      whileHover="hover"
      animate="rest"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex rounded-[8px] py-1 font-sans text-[17px] leading-[18.7px] tracking-[-0.17px] whitespace-nowrap text-white tablet:text-[16px] tablet:leading-[17.6px] tablet:tracking-normal"
    >
      <RollText>{label}</RollText>
    </motion.a>
  );
}

function LinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="flex flex-col items-start gap-px">
      {links.map((link) => (
        <li key={link.label}>
          <RollLink href={link.href} label={link.label} />
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------------------
 * Heritage roofline (sits between the cream Contact section and the footer)
 * Cut-out with transparent sky (3840×1440): the contact section's cream runs on behind the dome and the
 * sandstone facade fades into the navy footer. While the band scrolls in, the building rises from behind the footer.
 * Phone: fixed height, centred on the dome.
 * ------------------------------------------------------------------------- */

function HeritageRoofline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["16%", "0%"]);

  return (
    <div ref={ref} aria-hidden="true" className="relative h-[270px] w-full overflow-hidden bg-cream tablet:aspect-[3840/1440] tablet:h-auto">
      <motion.div className="absolute inset-0 motion-reduce:transform-none!" style={{ y }}>
        <Image
          src="/images/footer-denkmal-kuppel.webp"
          alt=""
          fill
          sizes="(min-width: 810px) 100vw, 720px"
          className="object-cover object-bottom"
        />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-[24%] bg-linear-to-t from-ink via-ink/55 to-ink/0" />
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Footer
 * ------------------------------------------------------------------------- */

function Newsletter() {
  return (
    <div className="flex w-full flex-col items-start gap-[22px] desktop:w-[476px] desktop:shrink-0">
      <h6 className="w-full font-serif text-[23px] leading-[27.6px] font-light tracking-[-1.15px] text-white tablet:text-[22px] tablet:leading-[26.4px] tablet:tracking-[-1.1px] desktop:text-[25px] desktop:leading-[30px] desktop:tracking-[-1.25px]">
        Neues zu Projekten, Standorten und Wissen – kompakt per E-Mail.
      </h6>
      <div className="flex w-full flex-col items-start justify-center gap-[11px]">
        <form
          action="#"
          onSubmit={(e) => e.preventDefault()}
          className="hairline flex h-[42px] w-[340px] items-center gap-1 overflow-hidden rounded-[8px] bg-ink p-1 [--hairline-w:1px] [--hairline:rgba(255,255,255,0.08)]"
        >
          <label className="flex h-[34px] min-w-0 flex-1 items-center py-2 pr-[2px] pl-[14px]">
            <span className="sr-only">E-Mail</span>
            <input
              type="email"
              name="email"
              required
              placeholder="Ihre E-Mail"
              className="w-full min-w-0 bg-transparent font-sans text-[16px] leading-[18px] text-white outline-none placeholder:text-[#999]"
            />
          </label>
          <button
            type="submit"
            aria-label="Newsletter abonnieren"
            className="flex h-[34px] w-[38px] shrink-0 items-center justify-center"
          >
            <span className="hairline flex size-[34px] items-center justify-center rounded-[6px] bg-white/[0.08] [--hairline-w:1px] [--hairline:rgba(255,255,255,0.2)]">
              <DiagonalArrowIcon className="size-[18px] text-white" />
            </span>
          </button>
        </form>
        <p className="w-full font-sans text-[17px] leading-[18.7px] tracking-[-0.17px] text-white opacity-65 tablet:text-[16px] tablet:leading-[17.6px] tablet:tracking-normal">
          Ihre Daten werden vertraulich behandelt.
        </p>
      </div>
    </div>
  );
}

function Kapitalanlagen() {
  return (
    <div className="flex w-full min-w-0 flex-col items-start gap-5 tablet:gap-7 desktop:flex-1">
      <ColumnLabel>Kapitalanlagen</ColumnLabel>
      <div className="flex w-full flex-col items-start gap-[30px] tablet:flex-row tablet:gap-[50px]">
        <div className="w-full tablet:min-w-0 tablet:flex-1">
          <LinkList links={KAPITALANLAGEN} />
        </div>
        <div className="w-full tablet:min-w-0 tablet:flex-1">
          <ul className="flex flex-col items-start gap-px">
            {STANDORTE.map((line) => (
              <li
                key={line}
                className="py-1 font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] text-white opacity-80 tablet:text-[16px] tablet:leading-[20.8px] tablet:tracking-normal"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <>
      <HeritageRoofline />
      <footer className="flex w-full flex-col items-center overflow-hidden bg-ink tablet:px-10">
        <div className="hairline flex w-full max-w-[1340px] flex-col items-center gap-[60px] px-[15px] pt-[120px] [--hairline-w:1px_0_0_0] tablet:gap-[130px] tablet:px-0 tablet:pt-[140px]">
          {/* Top: newsletter + Kapitalanlagen / Standorte */}
          <div className="flex w-full flex-col items-start gap-20 desktop:flex-row desktop:gap-[60px]">
            <Newsletter />
            <Kapitalanlagen />
          </div>

          {/* Middle: logo + tagline, menus */}
          <div className="hairline flex w-full flex-col items-start gap-[60px] pt-[60px] [--hairline-w:1px_0_0_0] tablet:gap-20 desktop:flex-row desktop:items-end desktop:gap-[60px]">
            <div className="flex w-full flex-col items-start gap-[30px] tablet:gap-12 desktop:w-[476px] desktop:shrink-0">
              <Link href="/" aria-label="MSH Sachwerte – Startseite" className="flex pt-[2px] text-white">
                <MshLogo size="lg" />
              </Link>
              <h6 className="w-full font-serif text-[21px] leading-[25.2px] font-light tracking-[-1.05px] text-white tablet:w-[400px] desktop:text-[22px] desktop:leading-[26.4px] desktop:tracking-[-1.1px]">
                Ausgewählte Kapitalanlageimmobilien in Denkmal, Neubau &amp; QNG und Bestand – persönlich geführt durch
                Jacek Wnuk.
              </h6>
            </div>
            <div className="grid w-full grid-cols-[160px_160px] gap-10 tablet:grid-cols-3 tablet:gap-x-0 tablet:gap-y-20 desktop:min-w-0 desktop:flex-1">
              {MENUS.map((menu) => (
                <div key={menu.title} className="flex flex-col items-start gap-5 tablet:gap-7">
                  <ColumnLabel>{menu.title}</ColumnLabel>
                  <LinkList links={menu.links} />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom: disclaimer + copyright */}
          <div className="hairline flex w-full items-center justify-center py-[30px] [--hairline-w:1px_0_0_0]">
            <div className="flex w-full flex-col items-start gap-3 tablet:items-center">
              <p className="max-w-[760px] font-sans text-[13px] leading-[18px] text-white opacity-55 tablet:text-center">
                MSH Sachwerte bietet keine individuelle Steuer- oder Rechtsberatung. Steuerliche Rahmenbedingungen
                werden erläutert; die persönliche Würdigung erfolgt durch befugte Berater.
              </p>
              <p className="font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] text-white">
                © 2026 MSH Sachwerte GmbH
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
