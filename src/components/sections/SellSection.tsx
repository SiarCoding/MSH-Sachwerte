import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { PillButton } from "@/components/PillButton";
import { ChartBarIcon, PresentationIcon, ShootingStarIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type Feature = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
};

const features: Feature[] = [
  {
    Icon: PresentationIcon,
    title: "Wirtschaftlich geprüft",
    text: "Standort, Objekt, Kaufpreis, Miete und Kosten werden gemeinsam betrachtet – nicht isoliert.",
  },
  {
    Icon: ChartBarIcon,
    title: "Transparent gerechnet",
    text: "Finanzierung, Liquidität und Cashflow werden nachvollziehbar dargestellt, inklusive Annahmen und Risiken.",
  },
  {
    Icon: ShootingStarIcon,
    title: "Im Netzwerk umgesetzt",
    text: "Spezialisierte Partner übernehmen Finanzierung, Vermietung und Verwaltung – koordiniert über einen Ansprechpartner.",
  },
];

const stats = [
  { amount: "Ahrensfelde", label: "Hauptsitz" },
  { amount: "Dresden", label: "Büro Dresden" },
  { amount: "3", label: "Anlageklassen unter einer Dachmarke" },
];

const vLine = "bg-[linear-gradient(rgba(255,255,255,0.4)_0%,rgba(255,255,255,0)_100%)]";

/**
 * "Investment-Check" (formerly "Sell with us").
 * desktop: section pad 100/16/0; container 1408x896 (pad 120/40/160, gap 80) over sell-bg.jpg (cover, left);
 *   header row (content flex-1 / right 455, gap 80), 3 white cards in a row (gap 20), stats row 940 (cards 286, gap 20, v-lines).
 * tablet: section pad 100/0/0 (image full-bleed), right 311, cards 2-col grid, smaller type.
 * phone: section pad 60/0/0, container pad 120/15/100 gap 60, no image, everything stacked, horizontal stat dividers.
 */
export function SellSection() {
  return (
    <section className="relative z-[1] flex flex-col items-center overflow-hidden bg-ink pt-[60px] tablet:pt-[100px] desktop:px-4">
      <div className="relative z-[1] flex w-full flex-col items-center justify-center gap-[60px] px-[15px] pt-[120px] pb-[100px] tablet:gap-20 tablet:px-10 tablet:pb-[160px]">
        {/* Background image */}
        <div className="absolute inset-0 z-0 hidden overflow-clip tablet:block">
          <Image src="/images/sell-bg.jpg" alt="" fill sizes="100vw" className="object-cover object-left" />
          {/* darkening + fade to ink (visible in reference, not captured in the computed-style dump) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,54,0.72)_0%,rgba(11,31,54,0.82)_45%,rgba(11,31,54,1)_72%)]"
          />
        </div>

        {/* Header */}
        <div className="relative flex w-full flex-col justify-center gap-5 pl-[30px] tablet:flex-row tablet:items-start tablet:gap-20 tablet:pl-0">
          <div aria-hidden="true" className={cn("absolute top-0 left-0 z-[1] h-full w-px", vLine)} />
          <div className="flex flex-col justify-center gap-[6px] tablet:flex-1 tablet:pl-9">
            <p className="font-sans text-[13px] leading-[15px] tracking-[0.52px] text-white uppercase opacity-80">
              Investment-Check
            </p>
            <h3 className="max-w-[620px] text-balance font-serif text-[40px] leading-[43.2px] font-light tracking-[-2px] text-white tablet:text-[44px] tablet:leading-[47.52px] tablet:tracking-[-2.2px] desktop:text-[50px] desktop:leading-[53px] desktop:tracking-[-2.5px]">
              Finden wir heraus, welche Immobilien&shy;strategie zu Ihrer Situation passt.
            </h3>
          </div>
          <div className="flex shrink-0 flex-col items-start justify-center gap-5 overflow-clip tablet:w-[311px] desktop:w-[455px]">
            <p className="text-balance font-sans text-[17px] leading-[22.95px] tracking-[-0.34px] text-white tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
              Im persönlichen Erstgespräch klären wir Ausgangssituation, Ziele und Finanzierungsrahmen – unverbindlich
              und ohne pauschale Versprechen.
            </p>
            <PillButton href="/kontakt" label="Investment-Check starten" variant="dark" className="w-[275px]" />
          </div>
        </div>

        {/* Feature cards */}
        <div className="relative z-[1] flex w-full flex-col items-start gap-[18px] overflow-clip tablet:grid tablet:auto-rows-fr tablet:grid-cols-2 tablet:gap-5 desktop:flex desktop:flex-row">
          {features.map(({ Icon, title, text }) => (
            <div key={title} className="flex w-full flex-row items-start gap-6 bg-white px-6 py-[34px] desktop:flex-1">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-[50px] bg-[rgba(0,0,0,0.05)] p-3">
                <Icon className="size-6 text-black" />
              </div>
              <div className="flex flex-1 flex-col justify-center gap-[10px]">
                <h5 className="text-balance font-serif text-[25px] leading-[27.5px] font-light tracking-[-1.25px] text-ink tablet:text-[28px] tablet:leading-[30.8px] tablet:tracking-[-1.4px]">
                  {title}
                </h5>
                <p className="text-balance font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] text-ink opacity-80">{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="relative flex w-full flex-col items-center justify-center gap-6 overflow-clip tablet:w-[940px] tablet:flex-row tablet:gap-5">
          {stats.map((s, i) => (
            <div key={s.label} className="contents">
              {i > 0 && (
                <div
                  aria-hidden="true"
                  className="z-[1] h-px w-full shrink-0 bg-[rgba(255,255,255,0.08)] tablet:h-[101px] tablet:w-px tablet:bg-[linear-gradient(rgba(255,255,255,0.4)_0%,rgba(255,255,255,0)_100%)]"
                />
              )}
              <div className="flex w-full flex-col items-center justify-center gap-[2px] tablet:w-[286px] tablet:shrink-0">
                <h3 className="text-center font-serif whitespace-nowrap text-[27px] leading-[28.62px] font-light tracking-[-1.35px] text-white tablet:text-[34px] tablet:leading-[36.04px] tablet:tracking-[-1.7px] desktop:text-[42px] desktop:leading-[44.52px] desktop:tracking-[-2.1px]">
                  {s.amount}
                </h3>
                <p className="text-balance text-center font-sans text-[17px] leading-[22.95px] tracking-[-0.34px] text-white opacity-75 tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
