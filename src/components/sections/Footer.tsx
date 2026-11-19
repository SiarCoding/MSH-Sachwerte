"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { DiagonalArrowIcon, LogoMark } from "@/components/icons";
import { RollText } from "@/components/RollText";

/* ---------------------------------------------------------------------------
 * Data (verbatim from the live site)
 * ------------------------------------------------------------------------- */

type FooterLink = { label: string; href: string };

const PROPERTY_TYPES: FooterLink[] = [
  { label: "Apartment", href: "/type/apartment" },
  { label: "Condo", href: "/type/condo" },
  { label: "Villa", href: "/type/villa" },
  { label: "Duplex", href: "/type/duplex" },
  { label: "Penthouse", href: "/type/penthouse" },
];

const CITIES: FooterLink[] = [
  { label: "San Diego", href: "/city/san-diego" },
  { label: "Los Angeles", href: "/city/los-angeles" },
  { label: "Beverly Hills", href: "/city/beverly-hills" },
  { label: "Newport Beach", href: "/city/newport-beach" },
  { label: "Santa Monica", href: "/city/santa-monica" },
];

const MENUS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Menu",
    links: [
      { label: "Home", href: "/" },
      { label: "Buy & Rent", href: "/listings" },
      { label: "Off-plan", href: "/off-plan" },
      { label: "Sell property", href: "/sell" },
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Menu",
    links: [
      { label: "Agents", href: "/about#team" },
      { label: "Blog", href: "/blog" },
      { label: "Agent CMS", href: "/agents/daniel-ashford" },
      { label: "Blog CMS", href: "/blog/a-clear-breakdown-of-the-luxury-home-buying-process" },
      { label: "404", href: "/404" },
    ],
  },
  {
    title: "Socials",
    links: [
      { label: "Twitter", href: "https://x.com" },
      { label: "Facebook", href: "https://facebook.com" },
      { label: "LinkedIn", href: "https://LinkedIn.com" },
      { label: "Instagram", href: "https://Instagram.com" },
      { label: "Tiktok", href: "https://tiktok.com" },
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

function LinkList({ links, format }: { links: FooterLink[]; format?: (label: string) => string }) {
  return (
    <ul className="flex flex-col items-start gap-px">
      {links.map((link) => (
        <li key={link.href}>
          <RollLink href={link.href} label={format ? format(link.label) : link.label} />
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------------------
 * Architecture image band (sits between the white Contact section and the footer)
 * Wrapper keeps the image's natural ratio (7680×2029 → 1440×380 / 1024×271 / 390×103).
 * Image is 110% tall and parallaxes: translateY = -(wrapper top in viewport) / 18
 * (measured: -50px when the band enters at the viewport bottom, 0 at the top, +5.6px per 100px after).
 * ------------------------------------------------------------------------- */

function ImageBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, (p) => {
    if (typeof window === "undefined" || !ref.current) return 0;
    const vh = window.innerHeight;
    const h = ref.current.offsetHeight;
    const top = vh - p * (vh + h);
    return -top / 18;
  });

  return (
    <div ref={ref} className="relative aspect-[7680/2029] w-full overflow-hidden">
      <motion.div className="absolute inset-x-0 top-0 h-[110%]" style={{ y }}>
        <Image
          src="/images/footer-architecture.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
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
        Insights on market trends,
        <br className="hidden desktop:inline" /> opportunities, and key movements
      </h6>
      <div className="flex w-full flex-col items-start justify-center gap-[11px]">
        <form
          action="#"
          onSubmit={(e) => e.preventDefault()}
          className="hairline flex h-[42px] w-[340px] items-center gap-1 overflow-hidden rounded-[8px] bg-ink p-1 [--hairline-w:1px] [--hairline:rgba(255,255,255,0.08)]"
        >
          <label className="flex h-[34px] min-w-0 flex-1 items-center py-2 pr-[2px] pl-[14px]">
            <span className="sr-only">Email</span>
            <input
              type="email"
              name="email"
              required
              placeholder="Your email "
              className="w-full min-w-0 bg-transparent font-sans text-[16px] leading-[18px] text-white outline-none placeholder:text-[#999]"
            />
          </label>
          <button
            type="submit"
            aria-label="Subscribe"
            className="flex h-[34px] w-[38px] shrink-0 items-center justify-center"
          >
            <span className="hairline flex size-[34px] items-center justify-center rounded-[6px] bg-white/[0.08] [--hairline-w:1px] [--hairline:rgba(255,255,255,0.2)]">
              <DiagonalArrowIcon className="size-[18px] text-white" />
            </span>
          </button>
        </form>
        <p className="w-full font-sans text-[17px] leading-[18.7px] tracking-[-0.17px] text-white opacity-65 tablet:text-[16px] tablet:leading-[17.6px] tablet:tracking-normal">
          Your data is handled with discretion
        </p>
      </div>
    </div>
  );
}

function CommonSearches() {
  return (
    <div className="flex w-full min-w-0 flex-col items-start gap-5 tablet:gap-7 desktop:flex-1">
      <ColumnLabel>Common searches</ColumnLabel>
      <div className="flex w-full flex-col items-start gap-[30px] tablet:flex-row tablet:gap-[50px]">
        <div className="w-full tablet:min-w-0 tablet:flex-1">
          <LinkList links={PROPERTY_TYPES} format={(t) => `${t} for sale & rent in California`} />
        </div>
        <div className="w-full tablet:min-w-0 tablet:flex-1">
          <LinkList links={CITIES} format={(c) => `Properties for sale in ${c}`} />
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <>
      <ImageBand />
      <footer className="flex w-full flex-col items-center overflow-hidden bg-ink tablet:px-10">
        <div className="hairline flex w-full max-w-[1340px] flex-col items-center gap-[60px] px-[15px] pt-[120px] [--hairline-w:1px_0_0_0] tablet:gap-[130px] tablet:px-0 tablet:pt-[140px]">
          {/* Top: newsletter + common searches */}
          <div className="flex w-full flex-col items-start gap-20 desktop:flex-row desktop:gap-[60px]">
            <Newsletter />
            <CommonSearches />
          </div>

          {/* Middle: logo + tagline, menus */}
          <div className="hairline flex w-full flex-col items-start gap-[60px] pt-[60px] [--hairline-w:1px_0_0_0] tablet:gap-20 desktop:flex-row desktop:items-end desktop:gap-[60px]">
            <div className="flex w-full flex-col items-start gap-[30px] tablet:gap-12 desktop:w-[476px] desktop:shrink-0">
              <Link href="/" aria-label="Ashford & Co home" className="flex pt-[2px]">
                <LogoMark className="size-16 text-sand" />
              </Link>
              <h6 className="w-full font-serif text-[21px] leading-[25.2px] font-light tracking-[-1.05px] text-white tablet:w-[400px] desktop:text-[22px] desktop:leading-[26.4px] desktop:tracking-[-1.1px]">
                Ashford &amp; Co represents exceptional properties across California—connecting clients with
                opportunities worth pursuing.
              </h6>
            </div>
            <div className="grid w-full grid-cols-[160px_160px] gap-10 tablet:grid-cols-3 tablet:gap-x-0 tablet:gap-y-20 desktop:min-w-0 desktop:flex-1">
              {MENUS.map((menu, i) => (
                <div key={i} className="flex flex-col items-start gap-5 tablet:gap-7">
                  <ColumnLabel>{menu.title}</ColumnLabel>
                  <LinkList links={menu.links} />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom: copyright */}
          <div className="hairline flex w-full items-center justify-center py-[30px] [--hairline-w:1px_0_0_0]">
            <div className="flex w-full flex-col items-start tablet:flex-row tablet:justify-center">
              <p className="font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] text-white">
                <span className="tablet:hidden">© Copyright. 2026</span>
                <span className="hidden tablet:inline">© Copyright Ashford &amp; Co. 2026</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
