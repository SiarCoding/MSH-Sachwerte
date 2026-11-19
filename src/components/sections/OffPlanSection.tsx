import { PillButton } from "@/components/PillButton";
import { cn } from "@/lib/utils";
import { CardHeading, Chip, PriceText, PropertyCard, SectionHeader } from "./PropertyCardParts";

type Project = {
  slug: string;
  location: string;
  title: string;
  payment: string;
  handover: string;
  price: string;
  image: string;
};

const projects: Project[] = [
  {
    slug: "pacific-crest-residences",
    location: "Bel Air, Los Angeles",
    title: "Pacific Crest residences",
    payment: "50/50",
    handover: "Q2 2027",
    price: "From $1.2M",
    image: "/images/offplan-1.webp",
  },
  {
    slug: "marina-vista-apartments",
    location: "Marina District, San Diego",
    title: "Marina Vista apartments",
    payment: "70/30",
    handover: "Q4 2026",
    price: "From $2.5M",
    image: "/images/offplan-2.webp",
  },
  {
    slug: "oceanfront-terraces",
    location: "The Flats, Beverly Hills",
    title: "Oceanfront Terraces",
    payment: "60/40",
    handover: "Q4 2027",
    price: "From $1.8M",
    image: "/images/offplan-3.webp",
  },
];

function InfoChip({ label, value }: { label: string; value: string }) {
  return (
    <Chip>
      <p className="font-sans text-[14px] leading-[16.8px] whitespace-nowrap text-white opacity-70">{label}</p>
      <p className="font-sans text-[14px] leading-[16.8px] whitespace-nowrap text-white">{value}</p>
    </Chip>
  );
}

/** Section 09 — "New launches" (/ Off-plan). Desktop shows 3 cards, tablet + phone show the first 2. */
export function OffPlanSection() {
  return (
    <section className="flex w-full justify-center bg-ink px-[15px] pt-[40px] pb-[60px] tablet:px-[40px] tablet:pt-[80px] tablet:pb-[150px]">
      <div className="relative flex w-full max-w-[1340px] flex-col items-center gap-[32px] pt-[80px] tablet:gap-[40px]">
        <div aria-hidden="true" className="absolute top-0 left-0 z-[1] h-px w-full bg-[rgba(255,255,255,0.15)]" />

        <SectionHeader
          eyebrow="/ Off-plan"
          title="New launches"
          desktopText="Access newly released developments across California’s most sought-after markets—positioned for long-term value."
          compactText="Explore a curated selection of premium properties across the most desirable markets—carefully chosen for lifestyle."
          className="gap-[10px]"
          topClassName="gap-[10px] tablet:gap-[12px]"
        />

        <div className="flex w-full flex-col items-center gap-[40px]">
          <div className="flex w-full items-center justify-end">
            <PillButton href="/off-plan" label="See new projects" variant="dark" className="w-[275px]" />
          </div>

          <div className="flex w-full flex-col items-start gap-[30px] tablet:flex-row">
            {projects.map((p, i) => (
              <PropertyCard
                key={p.slug}
                href={`/off-plan/${p.slug}`}
                image={p.image}
                alt={p.title}
                frameClassName="h-[360px]"
                imageClassName="object-top"
                className={cn(i === 2 && "hidden desktop:block")}
              >
                <div className="flex w-full flex-col items-start gap-[20px] overflow-hidden">
                  <CardHeading location={p.location} title={p.title} />
                  <div className="flex w-full flex-col items-start justify-center gap-[11px]">
                    <PriceText className="opacity-90">{p.price}</PriceText>
                    <div className="flex w-full items-start gap-[10px] overflow-hidden">
                      <InfoChip label="Handover:" value={p.handover} />
                      <InfoChip label="Payment plan:" value={p.payment} />
                    </div>
                  </div>
                </div>
              </PropertyCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
