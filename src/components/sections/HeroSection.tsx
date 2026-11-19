"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { PillButton } from "@/components/PillButton";
import { CaretDownIcon, MagnifyingGlassIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type FilterKey = "type" | "price" | "city";

type FilterDef = {
  key: FilterKey;
  label: string;
  options: string[];
};

const FILTERS: FilterDef[] = [
  {
    key: "type",
    label: "Property Type",
    options: ["Apartment", "Duplex", "Condo", "Penthouse", "Villa"],
  },
  {
    key: "price",
    label: "Price Range",
    options: ["< $100K", "$100K - 500K", "$500K - 1M", "$1M +"],
  },
  {
    key: "city",
    label: "City",
    options: ["Los Angeles", "San Diego", "Beverly Hills", "Newport Beach", "Santa Monica"],
  },
];

type DropdownProps = {
  filter: FilterDef;
  value: string | null;
  open: boolean;
  onToggle: () => void;
  onSelect: (option: string) => void;
};

function FilterDropdown({ filter, value, open, onToggle, onSelect }: DropdownProps) {
  return (
    <div className="relative min-w-0 flex-1 basis-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={onToggle}
        className="flex h-[37px] w-full cursor-pointer items-center justify-between px-4 py-[10px] text-left"
      >
        <span className="truncate font-sans text-[15px] leading-[16.5px] text-white">
          {value ?? filter.label}
        </span>
        <CaretDownIcon
          className={cn(
            "size-[15px] shrink-0 text-white/45 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={filter.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[calc(100%+10px)] left-[7px] z-20 w-[200px] bg-ink py-[2px]"
          >
            {filter.options.map((option) => (
              <li key={option} className="px-1 py-[2px]">
                <button
                  type="button"
                  role="option"
                  aria-selected={value === option}
                  onClick={() => onSelect(option)}
                  className="block w-full cursor-pointer px-3 py-[10px] text-left font-sans text-[16px] leading-[18px] text-white transition-colors duration-150 hover:bg-[#151515]"
                >
                  {option}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterDivider() {
  return <div aria-hidden="true" className="h-10 w-px shrink-0 bg-white/15 desktop:h-[41px]" />;
}

function FilterBar() {
  const [openKey, setOpenKey] = useState<FilterKey | null>(null);
  const [values, setValues] = useState<Record<FilterKey, string | null>>({
    type: null,
    price: null,
    city: null,
  });
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openKey) return;
    const onPointerDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setOpenKey(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openKey]);

  return (
    <div
      ref={barRef}
      className="relative z-[1] hidden w-full items-center justify-center gap-2 bg-black/65 px-6 py-[22px] backdrop-blur-[10px] tablet:flex desktop:gap-4 desktop:px-8"
    >
      {/* Search (desktop only) */}
      <label className="hidden h-[41px] w-[280px] shrink-0 cursor-text items-center gap-[10px] bg-white py-3 pr-5 pl-[15px] desktop:flex">
        <MagnifyingGlassIcon className="size-[14px] shrink-0 text-ink opacity-65" />
        <input
          type="text"
          placeholder="Search"
          aria-label="Search properties"
          className="w-full min-w-0 bg-transparent font-sans text-[15px] leading-[16.5px] text-ink outline-none placeholder:text-ink/65"
        />
      </label>

      {FILTERS.map((filter, i) => (
        <div key={filter.key} className="contents">
          {i > 0 && <FilterDivider />}
          <FilterDropdown
            filter={filter}
            value={values[filter.key]}
            open={openKey === filter.key}
            onToggle={() => setOpenKey((k) => (k === filter.key ? null : filter.key))}
            onSelect={(option) => {
              setValues((v) => ({ ...v, [filter.key]: option }));
              setOpenKey(null);
            }}
          />
        </div>
      ))}

      <Link
        href="/listings"
        className="flex h-10 min-w-0 flex-1 basis-0 items-center justify-center border border-white/45 font-sans text-[15px] leading-[18px] whitespace-nowrap text-white transition-opacity duration-200 hover:opacity-85"
      >
        See all properties
      </Link>
    </div>
  );
}

export function HeroSection() {
  const { scrollY } = useScroll();
  const videoY = useTransform(scrollY, (v) => v * 0.1);

  return (
    <section className="relative flex h-[97vh] w-full items-center justify-center bg-ink tablet:h-screen">
      <div className="relative flex h-full w-full flex-col items-center justify-end overflow-clip px-[15px] pt-[140px] tablet:px-10">
        {/* Background video + overlays */}
        <div className="absolute inset-0 z-[1] overflow-clip">
          <motion.div className="absolute inset-0 z-[1]" style={{ y: videoY }}>
            <video
              src="/videos/hero.mp4"
              poster="/images/video-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              className="size-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 z-[1] bg-ink opacity-40 mix-blend-darken" />
          <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,#121212_0%,rgba(18,18,18,0)_50%)] mix-blend-darken" />
          <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(18,18,18,0)_62%,#080808_100%)] mix-blend-darken" />
        </div>

        {/* Text container */}
        <div className="relative z-[1] flex w-full max-w-[1340px] flex-col items-start justify-end gap-[100px] px-4 pb-5 desktop:pr-0 desktop:pb-[44px] desktop:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_89.591%)]"
          />

          <h1 className="w-full font-serif text-[58px] leading-[55.68px] font-light tracking-[-2.9px] text-white tablet:w-[550px] tablet:text-[96px] tablet:leading-[88.32px] tablet:tracking-[-4.8px] desktop:text-[104px] desktop:leading-[95.68px] desktop:tracking-[-5.2px]">
            Luxury real estate, built on results
          </h1>

          <div className="flex w-full flex-col items-start gap-12 tablet:gap-8">
            <p className="w-full font-sans text-balance text-[17px] leading-[22.95px] tracking-[-0.34px] text-white tablet:w-[640px] tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
              Explore a curated selection of premium properties across the most desirable
              markets—carefully chosen for lifestyle, value, and long-term investment potential.
            </p>

            <FilterBar />

            <PillButton
              href="/listings"
              label="View our listings"
              variant="dark"
              className="w-[275px] tablet:hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
