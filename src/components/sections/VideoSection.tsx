"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Eyebrow } from "@/components/Eyebrow";
import { PauseIcon, PlayIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const partners = [
  { src: "/images/partner-1.png", alt: "Salford & Co." },
  { src: "/images/partner-2.png", alt: "Housemen Real Estate" },
  { src: "/images/partner-3.png", alt: "Warner & Spencer" },
  { src: "/images/partner-4.png", alt: "Tru Estate" },
];

/**
 * Video showcase + partners.
 * desktop: section pad 40/40/80, inner 1340 (pad 20/20/10, gap 120, hairline top/left/right),
 *   video 1300x620, content row (pad 0 24 0 32, gap 80): text + 2x2 logo grid (310x120 cells, gap 24).
 * tablet: inner full width, content stacks (gap 60), logo grid 2x424 gap 0, h4 32px.
 * phone: section pad 40/0, inner pad 18 gap 90, video 360 tall, h4 26px, logo grid 165 cols gap 16/24.
 */
export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  };

  return (
    <section className="flex flex-col items-center bg-ink py-10 tablet:px-10 tablet:pt-10 tablet:pb-20">
      <div
        className={cn(
          "hairline flex w-full max-w-[1340px] flex-col items-start gap-[90px] overflow-clip p-[18px]",
          "tablet:gap-[120px] tablet:px-5 tablet:pt-5 tablet:pb-[10px]",
          "[--hairline-w:1px_1px_0_1px] [--hairline:rgba(255,255,255,0.08)]",
        )}
      >
        {/* Video */}
        <div className="relative h-[360px] w-full overflow-hidden tablet:h-[620px]">
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            src="/videos/showcase.mp4"
            poster="/images/video-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          {/* bottom fade into ink (visible in reference, not captured in the dump) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0)_78%,rgba(8,8,8,0.95)_100%)]"
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute bottom-5 left-6 z-[3] flex items-center justify-center gap-[3px] overflow-hidden rounded-[1000px] bg-[rgba(255,255,255,0.07)] py-[7px] pr-[15px] pl-2 text-white backdrop-blur-[25px]"
          >
            <span className="flex h-[17px] w-[19px] items-center justify-center">
              {playing ? <PauseIcon className="size-[17px]" /> : <PlayIcon className="size-[17px]" />}
            </span>
            <span className="font-sans text-[17px] leading-[18.7px] tracking-[-0.17px] tablet:text-[16px] tablet:leading-[17.6px] tablet:tracking-normal">
              {playing ? "Pause" : "Play"}
            </span>
          </button>
        </div>

        {/* Content */}
        <div className="flex w-full flex-col items-start justify-center gap-[60px] tablet:pr-6 tablet:pl-8 desktop:flex-row desktop:gap-20">
          <div className="relative flex flex-col justify-center gap-[10px] pl-[30px] tablet:pl-9 desktop:flex-1">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 z-[1] h-full w-px bg-[linear-gradient(rgba(0,0,0,0.25)_0%,rgba(0,0,0,0)_100%)] opacity-80 tablet:bg-[linear-gradient(rgba(255,255,255,0.4)_0%,rgba(255,255,255,0)_100%)]"
            />
            <Eyebrow>/ OUR partners</Eyebrow>
            <h4 className="max-w-[600px] text-balance font-serif text-[26px] leading-[28.6px] font-light tracking-[-1.3px] text-white tablet:text-[32px] tablet:leading-[35.2px] tablet:tracking-[-1.6px] desktop:text-[38px] desktop:leading-[41.8px] desktop:tracking-[-1.9px]">
              We collaborate with respected developers, brokerages, and private clients—building long-term
              relationships grounded in results.
            </h4>
          </div>

          <div className="grid w-full shrink-0 grid-cols-2 gap-x-6 gap-y-4 overflow-clip tablet:gap-0 desktop:w-[645px] desktop:gap-6">
            {partners.map((p, i) => (
              <div
                key={p.src}
                className={cn(
                  "hairline flex h-[120px] items-center justify-center p-5 [--hairline:rgba(255,255,255,0.05)]",
                  i % 2 === 0 ? "[--hairline-w:1px_1px_0_0]" : "[--hairline-w:1px_0_0_0]",
                )}
              >
                <div className="relative h-[70px] w-[120px]">
                  <Image src={p.src} alt={p.alt} fill sizes="120px" className="object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
