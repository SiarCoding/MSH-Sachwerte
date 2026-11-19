"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { MapPinIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Shared building blocks for the "Featured listings" (section 04) and "New launches" (section 09) blocks.
 * Values from docs/research/dumps/{desktop,tablet,mobile}-0{4,9}-propreties.txt.
 */

const hoverTransition = { type: "spring", stiffness: 400, damping: 40 } as const;

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  /** paragraph shown at desktop (≥1200) */
  desktopText: string;
  /** paragraph shown at tablet + phone (Framer swaps the copy below 1200) */
  compactText: string;
  /** gap between the eyebrow/title block and the paragraph */
  className?: string;
  topClassName?: string;
};

/** Centred eyebrow → h2 → paragraph header. */
export function SectionHeader({
  eyebrow,
  title,
  desktopText,
  compactText,
  className,
  topClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex w-full flex-col items-center justify-center overflow-hidden text-center", className)}>
      <div className={cn("flex w-full flex-col items-center justify-center", topClassName)}>
        <p className="w-full font-sans text-[13px] leading-[17.55px] tracking-[0.26px] text-sand uppercase tablet:text-[15px] tablet:leading-[20.25px] tablet:tracking-[0.3px]">
          {eyebrow}
        </p>
        <h2 className="w-full font-serif text-[40px] leading-[40px] font-light tracking-[-2.2px] text-white tablet:text-[46px] tablet:leading-[46px] tablet:tracking-[-2.53px] desktop:text-[60px] desktop:leading-[60px] desktop:tracking-[-3.3px]">
          {title}
        </h2>
      </div>
      <div className="w-full opacity-80 tablet:w-[500px]">
        <p className="hidden font-sans text-balance text-[18px] leading-[24.3px] tracking-[-0.36px] text-white desktop:block">
          {desktopText}
        </p>
        <p className="font-sans text-balance text-[17px] leading-[22.95px] tracking-[-0.34px] text-white tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:hidden">
          {compactText}
        </p>
      </div>
    </div>
  );
}

type PropertyCardProps = {
  href: string;
  image: string;
  alt: string;
  /** image frame height class, e.g. "h-[340px]" */
  frameClassName: string;
  /** object-position class for the image */
  imageClassName?: string;
  className?: string;
  children: React.ReactNode;
};

/** Card shell: clipped image frame (zooms 1 → 1.04 on hover) + content area below (18px gap). */
export function PropertyCard({
  href,
  image,
  alt,
  frameClassName,
  imageClassName,
  className,
  children,
}: PropertyCardProps) {
  return (
    <motion.div initial="rest" animate="rest" whileHover="hover" className={cn("w-full min-w-0 tablet:flex-1", className)}>
      <Link href={href} className="flex w-full flex-col items-start justify-end gap-[18px]">
        <div className={cn("relative w-full overflow-hidden", frameClassName)}>
          <motion.div
            className="absolute inset-0"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.04 } }}
            transition={hoverTransition}
          >
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(min-width: 1200px) 427px, (min-width: 810px) 50vw, 100vw"
              className={cn("object-cover", imageClassName)}
            />
          </motion.div>
          {/* bottom fade into the section background (visible in reference screenshots) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0)_72%,#080808_100%)]"
          />
        </div>
        <div className="flex w-full flex-col items-center justify-center px-[12px]">{children}</div>
      </Link>
    </motion.div>
  );
}

/** Pin icon + location text ("Bel Air, Los Angeles"). */
export function LocationRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[6px] overflow-hidden opacity-85">
      <MapPinIcon className="size-[12px] shrink-0 text-white opacity-75" />
      <p className="font-sans text-[14px] leading-[16.8px] whitespace-nowrap text-white opacity-70">{children}</p>
    </div>
  );
}

/** Location + Spectral title stack (6px gap). */
export function CardHeading({ location, title }: { location: string; title: string }) {
  return (
    <div className="flex w-full flex-col items-start gap-[6px]">
      <LocationRow>{location}</LocationRow>
      <h5 className="w-full font-serif text-[25px] leading-[27.5px] font-light tracking-[-1.25px] text-white tablet:text-[28px] tablet:leading-[30.8px] tablet:tracking-[-1.4px]">
        {title}
      </h5>
    </div>
  );
}

/** Grey feature chip: 25px tall, padding 4/10, gap 6, bg rgba(128,128,128,.15), radius 1, opacity .9. */
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[25px] shrink-0 items-center gap-[6px] overflow-hidden rounded-[1px] bg-[rgba(128,128,128,0.15)] px-[10px] py-[4px] opacity-90">
      {children}
    </div>
  );
}

/** Price text: 16/19.2 (phone) → 18/21.6 (tablet) → 20/24 (desktop), letter-spacing 7%. */
export function PriceText({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-sans text-[16px] leading-[19.2px] tracking-[1.12px] whitespace-nowrap text-white tablet:text-[18px] tablet:leading-[21.6px] tablet:tracking-[1.26px] desktop:text-[20px] desktop:leading-[24px] desktop:tracking-[1.4px]",
        className,
      )}
    >
      {children}
    </p>
  );
}
