import Image from "next/image";
import { cn } from "@/lib/utils";

type GalleryImage = {
  src: string;
  alt: string;
  /** Ticker height in px (tablet/desktop): alternates 380 / 340 */
  tall: boolean;
};

const GALLERY: GalleryImage[] = [
  { src: "/images/gallery-1.webp", alt: "Bright living room with panoramic sea view", tall: true },
  { src: "/images/gallery-2.jpg", alt: "Agent shaking hands with a client", tall: false },
  { src: "/images/gallery-3.webp", alt: "Infinity pool terrace overlooking the ocean at dusk", tall: true },
  { src: "/images/gallery-4.jpg", alt: "Modern villa framed by greenery", tall: false },
];

/*
 * Ticker period: 4 × 540 + 4 × 28 = 2272px at ≈61px/s → 37.25s.
 * The list is rendered twice and translated 0 → -50% (globals.css `ticker`); the trailing
 * 28px padding keeps the loop seamless. Negative delay reproduces the captured start offset.
 */
function Ticker() {
  const items = [...GALLERY, ...GALLERY];
  return (
    <div className="hidden w-[2244px] shrink-0 overflow-hidden tablet:block">
      <ul className="flex w-max animate-ticker items-start gap-[28px] pr-[28px] [--ticker-duration:37.25s] [animation-delay:-1.4s]">
        {items.map((img, i) => (
          <li
            key={`${img.src}-${i}`}
            aria-hidden={i >= GALLERY.length ? true : undefined}
            className={cn("relative w-[540px] shrink-0 overflow-hidden", img.tall ? "h-[380px]" : "h-[340px]")}
          >
            <Image src={img.src} alt={i >= GALLERY.length ? "" : img.alt} fill sizes="540px" className="object-cover" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PerspectiveSection() {
  return (
    <section className="relative z-[1] flex flex-col items-center overflow-hidden bg-white desktop:px-4">
      <div className="relative z-[1] flex w-full flex-row items-center justify-center px-[15px] pt-[120px] pb-[100px] tablet:px-0">
        {/* Background image card (tablet + desktop only) */}
        <div className="absolute inset-0 hidden overflow-hidden tablet:block">
          <Image
            src="/images/perspective-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1200px) 1408px, 100vw"
            className="object-cover object-[0%_50%]"
          />
          {/* White wash measured from the reference: 75% white at the top → solid white at ≈52% */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.75)_0%,#ffffff_52%)]" />
        </div>

        <div className="relative z-[1] flex w-full flex-col items-center justify-center gap-[60px] pb-20 tablet:px-10 desktop:gap-20">
          {/* Header */}
          <div className="relative flex w-full flex-col items-start justify-center gap-5 pl-[30px] tablet:flex-row tablet:items-end tablet:gap-20 tablet:pl-0">
            <div className="absolute top-0 left-0 h-full w-px bg-[linear-gradient(rgba(0,0,0,0.25)_0%,rgba(0,0,0,0)_100%)] desktop:bg-[linear-gradient(rgba(0,0,0,0.4)_0%,rgba(0,0,0,0)_100%)]" />
            <div className="flex w-full flex-col items-start justify-center gap-[7px] tablet:w-auto tablet:flex-1 tablet:pl-[36px]">
              <p className="font-sans text-[13px] leading-[17.55px] tracking-[0.26px] text-ink uppercase opacity-80 tablet:text-[15px] tablet:leading-[20.25px] tablet:tracking-[0.3px]">
                Our perspective
              </p>
              <h3 className="max-w-[520px] font-serif text-[40px] leading-[43.2px] font-light tracking-[-2px] text-ink tablet:text-[44px] tablet:leading-[47.52px] tablet:tracking-[-2.2px] desktop:text-[50px] desktop:leading-[53px] desktop:tracking-[-2.5px]">
                {/* Non-breaking spaces reproduce the original line breaks at every breakpoint */}
                Defined by detail,&nbsp;shaped by&nbsp;experience &amp; guided by&nbsp;market understanding
              </h3>
            </div>
            <p className="w-full font-sans text-[17px] leading-[22.95px] tracking-[-0.34px] text-ink opacity-90 tablet:w-[311px] tablet:shrink-0 tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:w-[455px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
              Every property is presented with intent—
              <br />
              balancing design, positioning, and timing
              <br />
              to achieve the strongest possible outcome.
            </p>
          </div>

          {/* Phone: two stacked images */}
          <div className="flex w-full flex-col gap-5 tablet:hidden">
            {GALLERY.slice(0, 2).map((img) => (
              <div key={img.src} className="relative h-[300px] w-full overflow-hidden">
                <Image src={img.src} alt={img.alt} fill sizes="360px" className="object-cover" />
              </div>
            ))}
          </div>

          {/* Tablet / desktop: infinite ticker */}
          <Ticker />
        </div>
      </div>
    </section>
  );
}
