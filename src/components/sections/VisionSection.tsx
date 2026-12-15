"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "motion/react";
import { SectionRule } from "@/components/Eyebrow";
import { cn } from "@/lib/utils";

/**
 * Vision ("Vermögensstrategie") — SCROLL-DRIVEN.
 *
 * Extracted (desktop 1440): section bg white, padding 100 40 40, container 1340 gap 80.
 *  - Left 663 wide, position sticky top 100px, padding-bottom 50; 3 stacked images 597x660.
 *  - Right 637 wide: padding 0 0 120 40, gap 55, left 1px gradient line rgba(0,0,0,.2) -> 0 @ 79.179%.
 *    Blocks 540 tall, padding-right 30, centred h3 Spectral 42/44.52 w300 ls -2.1, bottom hairline.
 *  - Active image = last block whose top has crossed 50% of the viewport height; the top images
 *    crossfade out (opacity, 0.5s) to reveal the next one.
 *  - Tablet / phone: no image column, just the text blocks (34px / 27px headings).
 *
 * Sticky note: no ancestor inside this section sets overflow hidden/clip, so `position: sticky`
 * on the left column works (the original uses overflow: clip on section/container, which is not
 * needed here and was dropped to keep sticky safe).
 */

const BLOCKS = [
  "Ein gutes Einkommen ist noch keine Vermögensstrategie.",
  "Je früher die Strategie steht, desto länger kann Ihr Sachwert für Sie arbeiten.",
  "Steuerwirkung, Liquidität und Sachwertaufbau – individuell geprüft, nie pauschal versprochen.",
];

/** Bottom→top stacking order; `visibleUntil` = highest active index for which the layer is shown. */
const LAYERS = [
  {
    src: "/images/strategie-3-kalkulation.webp",
    alt: "Grundriss, Taschenrechner und Architekturmodell auf einem Besprechungstisch",
    visibleUntil: Infinity,
  },
  {
    src: "/images/strategie-2-beratung.webp",
    alt: "Jacek Wnuk prüft Unterlagen an einem Besprechungstisch",
    visibleUntil: 1,
  },
  {
    src: "/images/strategie-1-schreibtisch.webp",
    alt: "Schreibtisch mit Mappe am Fenster, Blick auf sanierte Altbaufassaden",
    visibleUntil: 0,
  },
];

export function VisionSection() {
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const { scrollY } = useScroll();

  const update = useCallback(() => {
    const mid = window.innerHeight / 2;
    let next = 0;
    blockRefs.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top <= mid) next = i;
    });
    setActive((prev) => (prev === next ? prev : next));
  }, []);

  useMotionValueEvent(scrollY, "change", update);

  useEffect(() => {
    // Initial measurement (e.g. page restored mid-scroll) — deferred to a frame callback.
    const raf = requestAnimationFrame(update);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  return (
    <section className="relative z-[1] flex w-full flex-col items-center bg-cream py-[60px] tablet:px-10 tablet:pt-[100px] tablet:pb-10">
      <div className="flex w-full max-w-[1340px] flex-col items-start gap-[60px] px-[15px] tablet:gap-20 tablet:px-4 desktop:px-0">
        <SectionRule tone="light">Vermögensstrategie</SectionRule>

        <div className="flex w-full items-start gap-10">
          {/* Left: sticky image stack (desktop only) */}
          <div className="sticky top-[100px] hidden h-[900px] w-[663px] shrink-0 pb-[50px] desktop:block">
            <div className="relative h-[660px] w-[597px]">
              {LAYERS.map((layer) => (
                <div
                  key={layer.src}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500 ease-out",
                    active <= layer.visibleUntil ? "opacity-100" : "opacity-0",
                  )}
                >
                  <Image src={layer.src} alt={layer.alt} fill sizes="597px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: text blocks */}
          <div className="relative flex w-full flex-col justify-center gap-[50px] pb-20 pl-8 tablet:max-w-[825px] tablet:gap-[55px] tablet:pb-[120px] tablet:pl-10 desktop:max-w-none desktop:flex-1">
            <div className="absolute top-0 left-0 h-full w-px bg-[linear-gradient(rgba(0,0,0,0.2)_0%,rgba(0,0,0,0)_79.179%)]" />
            {BLOCKS.map((text, i) => (
              <div
                key={text}
                ref={(el) => {
                  blockRefs.current[i] = el;
                }}
                className="flex w-full items-start border-b border-line-light pb-[30px] tablet:pr-[30px] tablet:pb-[55px] desktop:h-[540px] desktop:items-center desktop:pb-0"
              >
                <h3 className="w-full text-balance font-serif text-[27px] leading-[28.62px] font-light tracking-[-1.35px] text-ink tablet:text-[34px] tablet:leading-[36.04px] tablet:tracking-[-1.7px] desktop:text-[42px] desktop:leading-[44.52px] desktop:tracking-[-2.1px]">
                  {text}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
