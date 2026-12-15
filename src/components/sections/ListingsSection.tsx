import { PillButton } from "@/components/PillButton";
import { cn } from "@/lib/utils";
import { CardHeading, Chip, MoreLink, PropertyCard, SectionHeader } from "./PropertyCardParts";

type Pillar = {
  slug: string;
  category: string;
  title: string;
  text: string;
  chips: [string, string];
  href: string;
  image: string;
};

const pillars: Pillar[] = [
  {
    slug: "denkmal",
    category: "Anlageklasse 01",
    title: "Denkmal",
    text: "Historische Substanz, besondere Abschreibungsmöglichkeiten, Sanierungsqualität und langfristige Vermietbarkeit.",
    chips: ["Sanierungsqualität", "Denkmal-AfA*"],
    href: "/denkmalimmobilien",
    image: "/images/fassade-denkmal.webp",
  },
  {
    slug: "neubau-qng",
    category: "Anlageklasse 02",
    title: "Neubau & QNG",
    text: "Moderner Wohnraum, Energieeffizienz, aktuelle Abschreibungsmodelle und projektbezogene Förderung.",
    chips: ["Energieeffizienz", "QNG-Förderung*"],
    href: "/neubau-qng",
    image: "/images/fassade-neubau.webp",
  },
  {
    slug: "bestand",
    category: "Anlageklasse 03",
    title: "Bestand",
    text: "Bestehende Substanz, laufende Erträge, belastbare Kostenstruktur und nachvollziehbare Wirtschaftlichkeit.",
    chips: ["Laufende Erträge", "Cashflow"],
    href: "/bestandsimmobilien",
    image: "/images/fassade-bestand.webp",
  },
];

function LabelChip({ label }: { label: string }) {
  return (
    <Chip>
      <p className="font-sans text-[14px] leading-[16.8px] whitespace-nowrap text-white opacity-80">{label}</p>
    </Chip>
  );
}

/**
 * Section 04 — "Drei Säulen" (/ Kapitalanlagen). All three pillars are visible on every breakpoint:
 * desktop 3 columns, tablet 2 + 1 (third card centred), phone stacked.
 */
export function ListingsSection() {
  return (
    <section className="flex w-full justify-center bg-ink px-[15px] pt-[40px] pb-[60px] tablet:px-[40px] tablet:pt-[120px] tablet:pb-[150px]">
      <div className="flex w-full max-w-[1340px] flex-col items-center gap-[32px] tablet:gap-[40px]">
        <SectionHeader
          eyebrow="/ Kapitalanlagen"
          title="Drei Wege zum Sachwert. Eine Strategie."
          desktopText="Denkmal, Neubau & QNG und Bestand – drei Anlageklassen mit eigenen Stärken. Welche zu Ihrer Ausgangssituation passt, prüfen wir gemeinsam."
          compactText="Denkmal, Neubau & QNG und Bestand – drei Anlageklassen mit eigenen Stärken. Welche zu Ihrer Ausgangssituation passt, prüfen wir gemeinsam."
          className="gap-[8px] desktop:gap-[10px]"
          topClassName="gap-[14px]"
        />

        <div className="flex w-full flex-col items-center gap-[40px]">
          <div className="flex w-full items-center justify-end">
            <PillButton
              href="/kapitalanlageimmobilien"
              label="Alle Kapitalanlagen"
              variant="dark"
              className="w-[275px]"
            />
          </div>

          <div className="grid w-full grid-cols-1 items-stretch gap-[30px] tablet:grid-cols-2 desktop:grid-cols-3">
            {pillars.map((p, i) => (
              <PropertyCard
                key={p.slug}
                href={p.href}
                image={p.image}
                alt={p.title}
                frameClassName="h-[340px]"
                imageClassName="object-center"
                className={cn(
                  i === 2 &&
                    "tablet:col-span-2 tablet:w-[calc(50%-15px)] tablet:justify-self-center desktop:col-span-1 desktop:w-full",
                )}
              >
                <div className="flex w-full flex-1 flex-col items-start justify-between gap-[24px]">
                  <div className="flex w-full flex-col items-start gap-[10px]">
                    <CardHeading category={p.category} title={p.title} />
                    <p className="w-full font-sans text-[14px] leading-[19.6px] tracking-[-0.14px] text-white opacity-70 desktop:text-[15px] desktop:leading-[21px] desktop:tracking-[-0.15px]">
                      {p.text}
                    </p>
                  </div>
                  {/* Pinned to the card's bottom edge, so chips and link line up across all cards */}
                  <div className="flex w-full flex-col gap-[18px]">
                    <div className="flex flex-wrap items-start gap-[10px]">
                      {p.chips.map((c) => (
                        <LabelChip key={c} label={c} />
                      ))}
                    </div>
                    <MoreLink className="w-full justify-between border-t border-line-dark pt-[16px]" />
                  </div>
                </div>
              </PropertyCard>
            ))}
          </div>

          <p className="w-full font-sans text-[13px] leading-[18px] text-white opacity-55">
            * Steuerliche und förderrechtliche Wirkung ist stets individuell und projektbezogen zu prüfen. MSH
            Sachwerte bietet keine Steuer- oder Rechtsberatung.
          </p>
        </div>
      </div>
    </section>
  );
}
