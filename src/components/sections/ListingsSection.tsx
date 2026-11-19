import { PillButton } from "@/components/PillButton";
import { BedIcon, ShowerIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { CardHeading, Chip, PriceText, PropertyCard, SectionHeader } from "./PropertyCardParts";

type Listing = {
  slug: string;
  location: string;
  title: string;
  beds: string;
  baths: string;
  price: string;
  image: string;
};

const listings: Listing[] = [
  {
    slug: "forest-hills-apartment",
    location: "Bel Air, Los Angeles",
    title: "Forest hills apartment",
    beds: "3 Beds",
    baths: "3 Baths",
    price: "$462,000",
    image: "/images/listing-1.webp",
  },
  {
    slug: "centro-penthouse",
    location: "The Flats, Beverly Hills",
    title: "Centro lane penthouse",
    beds: "3 Beds",
    baths: "2 Baths",
    price: "$749,000",
    image: "/images/listing-2.webp",
  },
  {
    slug: "sobhaland-apartment",
    location: "Downtown, Santa Monica",
    title: "Sobhaland apartment",
    beds: "1 Beds",
    baths: "1 Baths",
    price: "$99,000",
    image: "/images/listing-3.webp",
  },
];

function FeatureChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Chip>
      <span className="flex size-[14px] shrink-0 opacity-90">{icon}</span>
      <p className="font-sans text-[14px] leading-[16.8px] whitespace-nowrap text-white opacity-80">{label}</p>
    </Chip>
  );
}

/** Section 04 — "Featured listings" (/ To buy). Desktop shows 3 cards, tablet + phone show the first 2. */
export function ListingsSection() {
  return (
    <section className="flex w-full justify-center bg-ink px-[15px] pt-[40px] pb-[60px] tablet:px-[40px] tablet:pt-[120px] tablet:pb-[150px]">
      <div className="flex w-full max-w-[1340px] flex-col items-center gap-[32px] tablet:gap-[40px]">
        <SectionHeader
          eyebrow="/ To buy"
          title="Featured listings"
          desktopText="Handpicked residences that define luxury living only for discenrning buyers."
          compactText="Explore a curated selection of premium properties across the most desirable markets—carefully chosen for lifestyle."
          className="gap-[8px] desktop:gap-[10px]"
          topClassName="gap-[14px]"
        />

        <div className="flex w-full flex-col items-center gap-[40px]">
          <div className="flex w-full items-center justify-end">
            <PillButton href="/listings" label="See all listings" variant="dark" className="w-[275px]" />
          </div>

          <div className="flex w-full flex-col items-start gap-[30px] tablet:flex-row">
            {listings.map((l, i) => (
              <PropertyCard
                key={l.slug}
                href={`/listings/${l.slug}`}
                image={l.image}
                alt={l.title}
                frameClassName="h-[340px]"
                imageClassName="object-center"
                className={cn(i === 2 && "hidden desktop:block")}
              >
                <div className="flex w-full flex-col items-start gap-[24px] overflow-hidden">
                  <CardHeading location={l.location} title={l.title} />
                  <div className="flex w-full items-center gap-[24px]">
                    <div className="flex min-w-0 flex-1 items-start gap-[10px] overflow-hidden">
                      <FeatureChip icon={<BedIcon className="size-full text-white" />} label={l.beds} />
                      <FeatureChip icon={<ShowerIcon className="size-full text-white" />} label={l.baths} />
                    </div>
                    <PriceText className="shrink-0">{l.price}</PriceText>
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
