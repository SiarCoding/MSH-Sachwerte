import { PillButton } from "@/components/PillButton";
import { cn } from "@/lib/utils";
import { CardHeading, Chip, PropertyCard, SectionHeader } from "./PropertyCardParts";

type Project = {
  slug: string;
  location: string;
  title: string;
  status: string;
  product: string;
  image: string;
};

/** Examples until MSH supplies real projects (then add name, price via <PriceText> and the actual status). */
const projects: Project[] = [
  {
    slug: "dresden-sachsen",
    location: "Dresden & Sachsen",
    title: "Stadtvilla in Striesen",
    status: "Beispielprojekt",
    product: "Denkmal",
    image: "/images/projekt-dresden.webp",
  },
  {
    slug: "leipzig-mitteldeutschland",
    location: "Leipzig / Mitteldeutschland",
    title: "Klinkerneubau in Plagwitz",
    status: "Beispielprojekt",
    product: "Neubau & QNG",
    image: "/images/projekt-leipzig.webp",
  },
  {
    slug: "berlin",
    location: "Berlin",
    title: "Wohnhaus der 1930er-Jahre",
    status: "Beispielprojekt",
    product: "Bestand",
    image: "/images/projekt-berlin.webp",
  },
];

function InfoChip({ label, value }: { label?: string; value: string }) {
  return (
    <Chip>
      {label && (
        <p className="font-sans text-[14px] leading-[16.8px] whitespace-nowrap text-white opacity-70">{label}</p>
      )}
      <p className="font-sans text-[14px] leading-[16.8px] whitespace-nowrap text-white">{value}</p>
    </Chip>
  );
}

/** Section 09 — "Projekte" (/ Projekte). Desktop shows 3 cards, tablet + phone show the first 2. */
export function OffPlanSection() {
  return (
    <section className="flex w-full justify-center bg-ink px-[15px] pt-[40px] pb-[60px] tablet:px-[40px] tablet:pt-[80px] tablet:pb-[150px]">
      <div className="relative flex w-full max-w-[1340px] flex-col items-center gap-[32px] pt-[80px] tablet:gap-[40px]">
        <div aria-hidden="true" className="absolute top-0 left-0 z-[1] h-px w-full bg-[rgba(255,255,255,0.15)]" />

        <SectionHeader
          eyebrow="/ Projekte"
          title="Ausgewählte Investitionsmöglichkeiten in Wachstumsregionen."
          desktopText="Fokus auf Dresden und Sachsen, ergänzt um Leipzig/Mitteldeutschland, Berlin und weitere ausgewählte Standorte."
          compactText="Fokus auf Dresden und Sachsen, ergänzt um Leipzig/Mitteldeutschland, Berlin und weitere ausgewählte Standorte."
          className="gap-[10px]"
          topClassName="gap-[10px] tablet:gap-[12px]"
        />

        <div className="flex w-full flex-col items-center gap-[40px]">
          <div className="flex w-full items-center justify-end">
            <PillButton href="/projekte" label="Aktuelle Projekte ansehen" variant="dark" className="w-[300px]" />
          </div>

          <div className="flex w-full flex-col items-start gap-[30px] tablet:flex-row">
            {projects.map((p, i) => (
              <PropertyCard
                key={p.slug}
                href="/projekte"
                image={p.image}
                alt={`Beispielprojekt: ${p.title}, ${p.location}`}
                frameClassName="h-[360px]"
                imageClassName="object-center"
                className={cn(i === 2 && "hidden desktop:block")}
              >
                <div className="flex w-full flex-col items-start gap-[20px] overflow-hidden">
                  <CardHeading location={p.location} title={p.title} />
                  <div className="flex w-full flex-wrap items-start gap-[10px] overflow-hidden">
                    <InfoChip value={p.status} />
                    <InfoChip label="Produktart:" value={p.product} />
                  </div>
                </div>
              </PropertyCard>
            ))}
          </div>

          <p className="w-full font-sans text-[13px] leading-[18px] text-white opacity-55">
            Beispielhafte Visualisierungen, keine konkreten Angebote.
          </p>
        </div>
      </div>
    </section>
  );
}
