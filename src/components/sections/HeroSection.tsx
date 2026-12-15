"use client";

import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { Eyebrow } from "@/components/Eyebrow";
import { PillButton } from "@/components/PillButton";

const PORTRAIT_QUERY = "(max-aspect-ratio: 3/4)";
const POINTER_SPRING = { stiffness: 60, damping: 18 };

/**
 * Hero — one viewport high with a background video (drone shot around a heritage building)
 * that plays once and holds its last frame.
 * No pinned scrolling: the next section follows right away. Depth comes from the mouse parallax and from the
 * stage folding back while it scrolls out. With reduced motion only the poster is shown.
 * The header reads `#hero` to stay transparent; the dark top shade keeps its white logo and links readable.
 * The copy sits at the far left edge (no max-width container) so the building on the right stays visible.
 * Content (bottom-aligned): kicker, H1, subline, CTA row
 * (primary pill "Investment-Check starten" + outline link "Aktuelle Projekte ansehen").
 */

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  // Leaving the hero: the stage folds back into the distance.
  const { scrollYProgress: leave } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const stageScale = useTransform(leave, [0, 1], [1, 0.86]);
  const stageRotateX = useTransform(leave, [0, 1], [0, 10]);
  const stageRadius = useTransform(leave, [0, 0.4], [0, 36]);
  // The headline fades before it would slide under the transparent header.
  const headlineOpacity = useTransform(leave, [0.06, 0.26], [1, 0]);

  // Mouse parallax: scene and text move against each other (-0.5 .. 0.5).
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const px = useSpring(pointerX, POINTER_SPRING);
  const py = useSpring(pointerY, POINTER_SPRING);
  const sceneRotateY = useTransform(px, (v) => v * 4);
  const sceneRotateX = useTransform(py, (v) => v * -3);
  const sceneX = useTransform(px, (v) => v * -28);
  const sceneY = useTransform(py, (v) => v * -18);
  const textX = useTransform(px, (v) => v * 22);
  const textY = useTransform(py, (v) => v * 12);

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointerX.set(e.clientX / window.innerWidth - 0.5);
    pointerY.set(e.clientY / window.innerHeight - 0.5);
  };
  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative h-svh w-full bg-ink"
    >
      <motion.div
        style={{
          scale: stageScale,
          rotateX: stageRotateX,
          borderRadius: stageRadius,
          transformPerspective: 1400,
        }}
        className="relative flex h-full w-full origin-bottom flex-col items-center justify-end overflow-clip px-[15px] pt-[100px] tablet:px-10 tablet:pt-[140px] motion-reduce:transform-none!"
      >
        {/* Background video + overlays */}
        <div aria-hidden="true" className="absolute inset-0 z-[1] overflow-clip [perspective:1200px]">
          <motion.div
            style={{ rotateX: sceneRotateX, rotateY: sceneRotateY, x: sceneX, y: sceneY, scale: 1.08 }}
            className="absolute inset-0 motion-reduce:transform-none!"
          >
            <picture>
              <source media={PORTRAIT_QUERY} srcSet="/images/hero-denkmal-poster-mobile.webp" />
              <img
                src="/images/hero-denkmal-poster.webp"
                alt=""
                fetchPriority="high"
                className="absolute inset-0 size-full object-cover"
              />
            </picture>
            <video
              autoPlay
              muted
              playsInline
              className="absolute inset-0 size-full object-cover motion-reduce:hidden"
            >
              <source media={PORTRAIT_QUERY} src="/videos/hero-denkmal-mobile.mp4" type="video/mp4" />
              <source src="/videos/hero-denkmal.mp4" type="video/mp4" />
            </video>
          </motion.div>
          {/* Neutral shade behind the copy only (bottom left); sky and building keep their original light */}
          <div className="absolute inset-0 z-[1] bg-[linear-gradient(0deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.4)_40%,rgba(0,0,0,0.14)_68%,rgba(0,0,0,0)_85%)] tablet:bg-[radial-gradient(ellipse_78%_100%_at_12%_100%,rgba(0,0,0,0.66)_0%,rgba(0,0,0,0.5)_35%,rgba(0,0,0,0.24)_68%,rgba(0,0,0,0)_100%)]" />
        </div>

        {/* Text container */}
        <div className="relative z-[1] flex w-full flex-col items-start justify-end gap-8 px-4 pb-5 desktop:pr-0 desktop:pb-[44px] desktop:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_89.591%)]"
          />

          <motion.div style={{ x: textX, y: textY }} className="relative w-full [text-shadow:0_1px_24px_rgba(0,0,0,0.35)] motion-reduce:transform-none!">
            <div className="flex w-full flex-col items-start gap-[56px] tablet:gap-[100px] desktop:gap-[clamp(48px,4vw,100px)]">
              <motion.div style={{ opacity: headlineOpacity }} className="flex w-full flex-col items-start gap-4 desktop:gap-5">
                <Eyebrow className="text-white opacity-100 [text-shadow:0_0_10px_rgba(0,0,0,0.55)]">Denkmal · Neubau &amp; QNG · Bestand</Eyebrow>
                <h1 className="w-full font-serif text-[48px] leading-[46.08px] font-light tracking-[-2.4px] text-balance text-white tablet:max-w-[700px] tablet:text-[80px] tablet:leading-[73.6px] tablet:tracking-[-4px] desktop:max-w-[10.75em] desktop:text-[clamp(64px,4.6vw,104px)] desktop:leading-[0.92] desktop:tracking-[-0.05em]">
                  Aus gutem Einkommen bleibende Werte machen.
                </h1>
              </motion.div>

              <div className="w-full">
                <p className="w-full font-sans text-balance text-[17px] leading-[22.95px] tracking-[-0.34px] text-white tablet:w-[640px] tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
                  Ausgewählte Kapitalanlageimmobilien in Denkmal, Neubau &amp; QNG und Bestand – persönlich
                  analysiert, strukturiert finanziert und langfristig begleitet.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="relative z-[1] flex w-full flex-col gap-4 tablet:w-auto tablet:flex-row tablet:flex-wrap tablet:items-center">
            <PillButton
              href="/kontakt"
              label="Investment-Check starten"
              variant="light"
              className="w-full rounded-[100px] bg-white tablet:w-auto tablet:min-w-[310px]"
            />
            <Link
              href="/projekte"
              className="flex h-[46px] w-full items-center justify-center rounded-[100px] border border-white/45 px-[24px] font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] whitespace-nowrap text-white transition-opacity duration-200 hover:opacity-85 tablet:w-auto"
            >
              Aktuelle Projekte ansehen
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Top shade behind the transparent header: sticks to the viewport top and leaves with the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        <div className="sticky top-0 h-[150px] bg-[linear-gradient(180deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.5)_30%,rgba(0,0,0,0.18)_66%,rgba(0,0,0,0)_100%)] desktop:h-[200px]" />
      </div>
    </section>
  );
}
