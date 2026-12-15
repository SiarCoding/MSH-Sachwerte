"use client";

import { motion, type Variants } from "motion/react";
import { CountUp } from "@/components/CountUp";
import { Eyebrow } from "@/components/Eyebrow";
import { cn } from "@/lib/utils";

/**
 * Briefing: figures may only go live with proof. Set to false once all three are documented
 * (objects brokered, volume, source of the rating).
 */
const FIGURES_UNVERIFIED = true;

const ease = [0.22, 1, 0.36, 1] as const;

const card: Variants = {
  hidden: { opacity: 0, y: 36 },
  shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.12, ease } }),
};
const fillUp: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.7, delay: 0.25, ease } },
};
const fillRight: Variants = {
  hidden: { clipPath: "inset(0% 100% 0% 0%)" },
  shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.7, delay: 0.35, ease } },
};

const WINDOWS = Array.from({ length: 300 }, (_, i) => ({ x: (i % 30) * 10, y: Math.floor(i / 30) * 14 }));
const TICKS = Array.from({ length: 40 }, (_, i) => i * 7.5);
const STAR = "M12 1.8l3.15 6.6 7.25.95-5.3 5.05 1.33 7.2L12 18.1l-6.43 3.5 1.33-7.2L1.6 9.35l7.25-.95z";

/** 300 windows, one per object. */
function Windows({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 296 136" className={cn("w-full", className)}>
      {WINDOWS.map((w) => (
        <rect key={`${w.x}-${w.y}`} x={w.x} y={w.y} width="6" height="10" fill="currentColor" />
      ))}
    </svg>
  );
}

/** 40 ticks, one per million. */
function Ticks({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 295 80" className={cn("w-full", className)}>
      {TICKS.map((x) => (
        <rect key={x} x={x} y="0" width="2.5" height="80" fill="currentColor" />
      ))}
    </svg>
  );
}

function Stars({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 136 24" className={cn("w-full", className)}>
      {[0, 28, 56, 84, 112].map((x) => (
        <path key={x} d={STAR} transform={`translate(${x} 0)`} fill="currentColor" />
      ))}
    </svg>
  );
}

/** Dim base layer with a bright copy that is revealed on scroll. */
function Filling({
  graphic: Graphic,
  base,
  fill,
  variants,
}: {
  graphic: (props: { className: string }) => React.ReactNode;
  base: string;
  fill: string;
  variants: Variants;
}) {
  return (
    <div aria-hidden="true" className="relative w-full">
      <Graphic className={base} />
      <motion.div variants={variants} className="absolute inset-0 motion-reduce:[clip-path:none]!">
        <Graphic className={fill} />
      </motion.div>
    </div>
  );
}

const cardClass =
  "flex min-h-[340px] flex-col justify-between gap-[40px] p-[26px] tablet:min-h-[400px] tablet:p-[24px] desktop:min-h-[460px] desktop:p-[34px]";
const figureClass =
  "block font-serif text-[76px] leading-[0.95] font-light tracking-[-4px] whitespace-nowrap tablet:text-[62px] tablet:tracking-[-3.2px] desktop:text-[104px] desktop:tracking-[-5.6px]";
const labelClass = "font-sans text-[16px] leading-[21px] tracking-[-0.16px] desktop:text-[18px] desktop:leading-[24px]";

/** Track record right below the hero: every mark counts (300 windows, 40 ticks, 5 stars). */
export function TrackRecordSection() {
  return (
    <section className="relative z-[1] flex w-full justify-center bg-ink px-[15px] pt-[80px] pb-[60px] tablet:px-10 tablet:pt-[110px] tablet:pb-[80px]">
      <div className="flex w-full max-w-[1340px] flex-col gap-[36px] tablet:gap-[52px]">
        <div className="flex flex-col gap-[14px]">
          <Eyebrow className="opacity-100">/ Erfahrung in Zahlen</Eyebrow>
          <h2 className="max-w-[760px] font-serif text-[40px] leading-[43.2px] font-light tracking-[-2px] text-balance text-white tablet:text-[44px] tablet:leading-[47.52px] tablet:tracking-[-2.2px] desktop:text-[50px] desktop:leading-[53px] desktop:tracking-[-2.5px]">
            Ergebnisse, die zählen.
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-[15px] tablet:grid-cols-[1.25fr_1fr_1fr] desktop:gap-[20px]"
        >
          <motion.div
            variants={card}
            custom={0}
            className={cn(cardClass, "bg-[linear-gradient(150deg,#D3BE9C_0%,#B59A73_55%,#9A8059_100%)] text-ink")}
          >
            <Filling graphic={Windows} base="text-ink/15" fill="text-ink" variants={fillUp} />
            <div className="flex flex-col gap-[10px]">
              <p className={figureClass}>
                <CountUp to={300} />+
              </p>
              <p className={labelClass}>Objekte vermittelt</p>
            </div>
          </motion.div>

          <motion.div variants={card} custom={1} className={cn(cardClass, "bg-ink-2 text-white")}>
            <Filling graphic={Ticks} base="text-white/12" fill="text-sand" variants={fillRight} />
            <div className="flex flex-col gap-[10px]">
              <p className={figureClass}>
                <CountUp to={40} />
                <span className="pl-[10px] text-[0.42em] tracking-[-0.03em]">Mio. €</span>
              </p>
              <p className={cn(labelClass, "opacity-80")}>Vermittlungsvolumen</p>
            </div>
          </motion.div>

          <motion.div variants={card} custom={2} className={cn(cardClass, "bg-cream text-ink")}>
            <Filling graphic={Stars} base="text-ink/12" fill="text-sand" variants={fillRight} />
            <div className="flex flex-col gap-[10px]">
              <p className={figureClass}>
                <CountUp to={5} decimals={1} />
              </p>
              <p className={cn(labelClass, "opacity-80")}>von 5 Sternen in der Kundenbewertung</p>
            </div>
          </motion.div>
        </motion.div>

        {FIGURES_UNVERIFIED && (
          <p className="font-sans text-[13px] leading-[18px] text-white opacity-60">
            [Platzhalter – Nachweis der Kennzahlen ausstehend]
          </p>
        )}
      </div>
    </section>
  );
}
