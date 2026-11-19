"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Pill CTA used across the page ("More about us", "See all listings", "See all insights", "Sell your property"...).
 *
 * Extracted (desktop):
 *  - a: 275x46 (fixed width 275 on desktop), radius 100px, padding 6px 6px 6px 21px, overflow hidden,
 *       flex row, space-between, items-center. Border drawn as ::after 1px —
 *       dark: rgba(255,255,255,.08) | light: rgba(11,31,54,0.14)
 *  - label: TASA 17px / 22.1px, ls -0.17px. dark: white -> #0B1F36 on hover | light: #0B1F36 -> white
 *  - circle: 34x34, radius 50%, dark: bg white -> #0B1F36 | light: bg #0B1F36 -> white (z-2)
 *  - arrow (Phosphor ArrowRight): 31x31 rotated -45deg at rest -> 22x22 rotate 0 on hover;
 *       dark: #0B1F36 -> white | light: white -> #0B1F36
 *  - "circle transition" fill (z-1): 35x35 circle centred on the circle, scales to 520x520 on hover in the original (275px pill); we use 900px so wider German pills (up to ~420px) are fully flooded;
 *       dark fill: white | light fill: #0B1F36 — fills the whole pill (pill clips it).
 *  - Timing: Framer spring, settles ≈200–250ms (≈60% done at 80ms). We use a 0.35s spring-like ease.
 */
type Props = {
  href: string;
  label: string;
  variant?: "dark" | "light";
  className?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;
const t = { duration: 0.4, ease };

export function PillButton({ href, label, variant = "dark", className }: Props) {
  const dark = variant === "dark";
  const fg = dark ? "#ffffff" : "#0B1F36";
  const bg = dark ? "#0B1F36" : "#ffffff";

  return (
    <motion.div initial="rest" animate="rest" whileHover="hover" className={cn("inline-flex", className)}>
      <Link
        href={href}
        className={cn(
          "hairline relative flex h-[46px] w-full items-center justify-between overflow-hidden rounded-[100px] py-[6px] pr-[6px] pl-[21px]",
          dark
            ? "[--hairline:rgba(255,255,255,0.08)]"
            : "[--hairline:rgba(11,31,54,0.14)]",
        )}
      >
        <span className="relative z-[2] grid">
          <motion.span
            className="col-start-1 row-start-1 font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] whitespace-nowrap"
            style={{ color: fg }}
            variants={{ rest: { opacity: 1 }, hover: { opacity: 0 } }}
            transition={t}
          >
            {label}
          </motion.span>
          <motion.span
            aria-hidden="true"
            className="col-start-1 row-start-1 font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] whitespace-nowrap"
            style={{ color: bg }}
            variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
            transition={t}
          >
            {label}
          </motion.span>
        </span>

        <span className="relative flex size-[34px] items-center justify-center">
          {/* expanding fill */}
          <motion.span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 z-[1] size-[35px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ backgroundColor: fg }}
            variants={{ rest: { scale: 1 }, hover: { scale: 900 / 35 } }}
            transition={{ duration: 0.6, ease }}
          />
          {/* circle */}
          <motion.span
            className="relative z-[2] flex size-[34px] items-center justify-center overflow-hidden rounded-full"
            variants={{ rest: { backgroundColor: fg }, hover: { backgroundColor: bg } }}
            transition={t}
          >
            <motion.span
              className="flex items-center justify-center"
              variants={{
                rest: { rotate: -45, width: 31, height: 31, color: bg },
                hover: { rotate: 0, width: 22, height: 22, color: fg },
              }}
              transition={t}
            >
              <ArrowRightIcon className="size-full" />
            </motion.span>
          </motion.span>
        </span>
      </Link>
    </motion.div>
  );
}
