"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MshLogo } from "@/components/MshLogo";
import { RollText } from "@/components/RollText";
import { cn } from "@/lib/utils";

/**
 * Header — two navs (Framer "Desktop" / "Tablet/Phone" variants).
 *
 *  - Top nav: absolute over the hero, transparent, white content; scrolls away with the page.
 *  - Sticky nav: fixed, rendered only while scrollY > 2 (instant, no animation).
 *      desktop (>=1200): bg #0B1F36, white content
 *      tablet/phone (<1200): bg white, dark logo + dark hamburger
 *  - <1200: hamburger opens a cream panel (serif 28px links + dark "Investment-Check starten" pill).
 *
 * Measurements: desktop h68 / pad 0 40 / inner 18px 0; tablet h62 / pad 0 40 / inner 18px 0;
 * phone h50 / pad 0 15 / inner 12px 0.
 */

const LINKS = [
  { label: "Kapitalanlagen", href: "/kapitalanlageimmobilien" },
  { label: "Projekte", href: "/projekte" },
  { label: "Kundenstimmen", href: "/kundenstimmen" },
  { label: "Wissen", href: "/wissen" },
  { label: "Über MSH", href: "/ueber-msh" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

const CTA = { label: "Investment-Check starten", href: "/kontakt" } as const;

type Tone = "light" | "dark";

function Logo({ tone }: { tone: Tone }) {
  const color = tone === "light" ? "text-white" : "text-ink";
  return (
    <Link
      href="/"
      aria-label="MSH Sachwerte – Startseite"
      className={cn("flex h-[25px] shrink-0 items-center justify-self-start whitespace-nowrap", color)}
    >
      <MshLogo />
    </Link>
  );
}

function DesktopLinks() {
  // Centred column of a 1fr/auto/1fr grid (visually identical to absolute centring, but it can never
  // collide with the logo or the wider German CTA). Slightly tighter link padding below 1440px.
  return (
    <div className="flex items-center justify-center gap-[4px] min-[1440px]:gap-[10px]">
      {LINKS.map((l) => (
        <motion.div key={l.href} initial="rest" animate="rest" whileHover="hover" className="flex">
          <Link
            href={l.href}
            className="flex items-center justify-center overflow-hidden rounded-[8px] px-[10px] py-[4px] font-sans text-[16px] min-[1440px]:px-[12px] leading-[17.6px] whitespace-nowrap text-white"
          >
            <RollText>{l.label}</RollText>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

function CtaPill() {
  return (
    <motion.div
      initial="rest"
      animate="rest"
      whileHover="hover"
      variants={{ rest: { opacity: 1 }, hover: { opacity: 0.9 } }}
      transition={{ duration: 0.2 }}
      className="flex justify-self-end"
    >
      <Link
        href={CTA.href}
        className="flex h-[32px] items-center justify-center overflow-hidden rounded-[40px] bg-white px-[24px] py-[7px] font-sans text-[16px] leading-[17.6px] whitespace-nowrap text-ink"
      >
        <RollText>{CTA.label}</RollText>
      </Link>
    </motion.div>
  );
}

function Burger({ tone, open, onClick }: { tone: Tone; open: boolean; onClick: () => void }) {
  const line = open || tone === "dark" ? "bg-ink" : "bg-white";
  const t = { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const };
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={onClick}
      className="relative h-[26px] w-[30px] shrink-0 cursor-pointer"
    >
      <motion.span
        className={cn("absolute left-0 h-[2px] w-[30px]", line)}
        initial={false}
        animate={open ? { top: 12, rotate: 45 } : { top: 6, rotate: 0 }}
        transition={t}
      />
      <motion.span
        className={cn("absolute left-0 h-[2px] w-[30px]", line)}
        initial={false}
        animate={open ? { top: 12, rotate: -45 } : { top: 18, rotate: 0 }}
        transition={t}
      />
    </button>
  );
}

function MobilePanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div
      key="panel"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <nav className="flex flex-col items-start gap-[14px] pt-[50px]">
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={onNavigate}
            className="rounded-[8px] py-[4px] font-serif text-[28px] leading-[33.6px] tracking-[-1.4px] whitespace-nowrap text-ink"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="pt-[50px] pb-[24px]">
        <motion.div initial="rest" animate="rest" whileHover="hover" className="flex w-fit min-w-[300px] max-w-full">
          <Link
            href={CTA.href}
            onClick={onNavigate}
            className="flex h-[44px] w-full items-center justify-center overflow-hidden rounded-[40px] bg-ink px-[24px] py-[9px] font-sans text-[20px] leading-[26px] tracking-[-0.5px] whitespace-nowrap text-white"
          >
            <RollText>{CTA.label}</RollText>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

type NavProps = {
  sticky: boolean;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
};

function NavBar({ sticky, open, onToggle, onClose }: NavProps) {
  // Desktop content tone is always light (transparent top / #0B1F36 sticky).
  // Tablet/phone: top nav light, sticky nav (white bg) dark; open panel is white with dark content.
  const compactTone: Tone = sticky || open ? "dark" : "light";

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-[8]",
        sticky ? "fixed" : "absolute",
        // compact (<1200) background
        open ? "bg-cream" : sticky ? "bg-cream" : "bg-transparent",
        // desktop background
        sticky ? "desktop:bg-ink" : "desktop:bg-transparent",
      )}
    >
      {/* Desktop (>=1200) */}
      <div className="hidden h-[68px] px-[40px] desktop:flex desktop:items-center desktop:justify-center">
        <div className="hairline relative mx-auto grid h-full w-full max-w-[1340px] grid-cols-[1fr_auto_1fr] items-center gap-[16px] py-[18px] [--hairline-w:0_0_1px_0]">
          <Logo tone="light" />
          <DesktopLinks />
          <CtaPill />
        </div>
      </div>

      {/* Tablet + phone (<1200) */}
      <div className="px-[15px] tablet:px-[40px] desktop:hidden">
        <div className="flex flex-col py-[12px] tablet:py-[18px]">
          <div className="flex h-[26px] items-center justify-between">
            <Logo tone={compactTone} />
            <Burger tone={compactTone} open={open} onClick={onToggle} />
          </div>
          <AnimatePresence initial={false}>{open && <MobilePanel onNavigate={onClose} />}</AnimatePresence>
        </div>
      </div>
    </header>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  return (
    <>
      <NavBar sticky={false} open={open && !scrolled} onToggle={toggle} onClose={close} />
      {scrolled && <NavBar sticky open={open} onToggle={toggle} onClose={close} />}
    </>
  );
}
