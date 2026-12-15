"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { Eyebrow } from "@/components/Eyebrow";
import { PillButton } from "@/components/PillButton";
import { useScrollRotation } from "@/hooks/useScrollRotation";
import { cn } from "@/lib/utils";
import type { FrameSet } from "@/lib/preloadFrames";

const DESKTOP: FrameSet = { path: "/sequences/denkmal-haus/desktop", count: 53 };
const MOBILE: FrameSet = { path: "/sequences/denkmal-haus/mobile", count: 27 };
const MOBILE_QUERY = "(max-width: 809px)";

/** Pixel size of the desktop frames; hotspot positions refer to it. */
const FRAME = { width: 1428, height: 1040 };

type Hotspot = {
  title: string;
  text: string;
  /** Position in frame pixels at the start, middle and end of the rotation. */
  x: [number, number, number];
  y: [number, number, number];
};

const HOTSPOTS: Hotspot[] = [
  {
    title: "Historische Substanz",
    text: "Architektur mit eigenem Charakter, die sich nicht beliebig vermehren lässt.",
    x: [1081, 1117, 1094],
    y: [243, 211, 193],
  },
  {
    title: "Sanierungsqualität",
    text: "Wir prüfen Standort, Objekt und Kaufpreis, bevor wir eine Immobilie vorstellen.",
    x: [949, 942, 924],
    y: [436, 432, 414],
  },
  {
    title: "Vermietbarkeit",
    text: "Vermietung und Verwaltung koordinieren wir mit unserem Partnernetzwerk.",
    x: [757, 739, 726],
    y: [643, 643, 643],
  },
  {
    title: "Denkmal-AfA",
    text: "Besondere Abschreibungsmöglichkeiten. Ob und wie sie wirken, hängt von Ihrer steuerlichen Situation ab.",
    x: [1081, 1087, 1126],
    y: [629, 626, 621],
  },
];

const STOPS = [0, 0.5, 1];
const ease = [0.22, 1, 0.36, 1] as const;

function HotspotCard({ hotspot, className }: { hotspot: Hotspot; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.3, ease }}
      className={cn("flex flex-col gap-2 rounded-[4px] bg-ink/85 p-5 text-white backdrop-blur-[14px]", className)}
    >
      <p className="font-serif text-[24px] leading-[26.4px] font-light tracking-[-0.9px]">{hotspot.title}</p>
      <p className="font-sans text-[14px] leading-[19.6px] tracking-[-0.14px] opacity-85">{hotspot.text}</p>
    </motion.div>
  );
}

function HotspotPoint({
  hotspot,
  progress,
  open,
  onToggle,
}: {
  hotspot: Hotspot;
  progress: MotionValue<number>;
  open: boolean;
  onToggle: () => void;
}) {
  const left = useTransform(progress, STOPS, hotspot.x.map((v) => `${(v / FRAME.width) * 100}%`));
  const top = useTransform(progress, STOPS, hotspot.y.map((v) => `${(v / FRAME.height) * 100}%`));

  return (
    <motion.div style={{ left, top }} className={cn("absolute size-0", open ? "z-[3]" : "z-[2]")}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={hotspot.title}
        className="group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="absolute size-8 animate-ping rounded-full bg-white/50 [animation-duration:2.4s] motion-reduce:animate-none"
          />
        )}
        <span className="relative flex size-8 items-center justify-center rounded-full bg-white text-ink shadow-[0_4px_18px_rgba(11,31,54,0.35)] transition-transform duration-300 group-hover:scale-110 tablet:size-9">
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className={cn("size-3 transition-transform duration-300", open && "rotate-45")}
          >
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <AnimatePresence>
        {open && <HotspotCard hotspot={hotspot} className="absolute top-[-28px] right-[34px] hidden w-[270px] tablet:flex" />}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * Denkmal im Detail — a cut-out heritage villa that rotates while the section scrolls by (no pinning),
 * with four hotspots attached to the building. Cards open next to the point, on phones below the stage.
 */
export function HeritageSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const progress = useMotionValue(0.5);
  const [active, setActive] = useState<number | null>(null);
  useScrollRotation({
    stageRef,
    canvasRef,
    posterRef,
    desktop: DESKTOP,
    mobile: MOBILE,
    mobileQuery: MOBILE_QUERY,
    progress,
  });

  return (
    <section className="flex w-full justify-center overflow-clip bg-cream px-[15px] py-[80px] text-ink tablet:px-10 tablet:py-[120px]">
      <div className="flex w-full max-w-[1340px] flex-col gap-[40px] desktop:flex-row desktop:items-center desktop:gap-[30px]">
        <div className="flex flex-col items-start gap-[28px] desktop:w-[380px] desktop:shrink-0">
          <div className="flex flex-col gap-[14px]">
            <Eyebrow className="opacity-100">/ Denkmal im Detail</Eyebrow>
            <h3 className="font-serif text-[40px] leading-[43.2px] font-light tracking-[-2px] text-balance tablet:text-[44px] tablet:leading-[47.52px] tablet:tracking-[-2.2px] desktop:text-[50px] desktop:leading-[53px] desktop:tracking-[-2.5px]">
              Was ein Denkmal als Kapitalanlage ausmacht.
            </h3>
          </div>
          <p className="max-w-[560px] font-sans text-[17px] leading-[24px] tracking-[-0.25px] opacity-75">
            Historische Substanz, Sanierungsqualität und langfristige Vermietbarkeit. Tippen Sie auf die Punkte am Gebäude.
          </p>
          <PillButton href="/denkmalimmobilien" label="Denkmalimmobilien" variant="light" className="w-[275px]" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div ref={stageRef} className="relative aspect-[1428/1040] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element -- already sized, shares the frame cache */}
            <img
              ref={posterRef}
              src={`${DESKTOP.path}/frame-0027.webp`}
              alt="Visualisierung einer sanierten Gründerzeitvilla mit Eckturm und Vorgarten"
              width={FRAME.width}
              height={FRAME.height}
              loading="lazy"
              className="absolute inset-0 size-full"
            />
            <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
            {HOTSPOTS.map((hotspot, i) => (
              <HotspotPoint
                key={hotspot.title}
                hotspot={hotspot}
                progress={progress}
                open={active === i}
                onToggle={() => setActive(active === i ? null : i)}
              />
            ))}
          </div>
          <div className="tablet:hidden">
            <AnimatePresence mode="wait">
              {active !== null && <HotspotCard key={active} hotspot={HOTSPOTS[active]} />}
            </AnimatePresence>
          </div>
          <p className="text-right font-sans text-[12px] leading-[16px] opacity-55">Visualisierung, kein konkretes Angebot</p>
        </div>
      </div>
    </section>
  );
}
