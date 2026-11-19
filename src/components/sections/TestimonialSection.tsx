"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionRule } from "@/components/Eyebrow";
import { QuoteIcon } from "@/components/icons";

type Testimonial = {
  image: string;
  quote: string;
  name: string;
  role: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    image: "/images/testimonial-1.webp",
    quote:
      "Working with Daniel Ashford brought clarity to decisions we had been delaying for months. The strategy & communication made the entire process feel structured and controlled from start to finish.",
    name: "Daniela Collins",
    role: "Founder & Investor",
  },
  {
    image: "/images/testimonial-2.webp",
    quote:
      "Daniel and his team handled every detail with precision and discretion. From positioning to negotiation, the process was clear & efficient and the outcome exceeded our expectations in both timing and value.",
    name: "Lauren Mitchell",
    role: "Private Client",
  },
  {
    image: "/images/testimonial-3.webp",
    quote:
      "We were navigating a competitive market, but Daniel’s insight & negotiation approach made all the difference. Every step was handled with confidence, giving us a strong position and a smooth closing.",
    name: "Jonathan Reed",
    role: "Business Owner",
  },
];

const FADE = { duration: 0.2, ease: "easeOut" } as const;

export function TestimonialSection() {
  const [active, setActive] = useState(0);
  const t = TESTIMONIALS[active];

  return (
    <section className="flex flex-col items-center bg-ink px-[15px] pt-10 pb-[60px] tablet:px-10 tablet:pt-[120px] tablet:pb-[90px]">
      <div className="flex w-full max-w-[1340px] flex-col items-center justify-center gap-8 tablet:gap-[50px] desktop:gap-20">
        <SectionRule tone="dark" className="pt-[29px]">What our clients say</SectionRule>

        <div className="flex w-full flex-col items-center gap-6 bg-ink tablet:h-[580px] tablet:flex-row tablet:gap-0">
          {/* Image */}
          <div className="relative h-[340px] w-full overflow-hidden tablet:h-full tablet:w-auto tablet:flex-1 tablet:basis-0">
            <motion.div key={t.image} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={FADE}>
              <Image
                src={t.image}
                alt={t.name}
                fill
                sizes="(min-width: 1200px) 650px, (min-width: 810px) 46vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            {/* Radial vignette to #080808 (measured from the reference capture: linear falloff to the closest sides) */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,rgba(8,8,8,0)_0%,#080808_100%)]" />
          </div>

          {/* Text column */}
          <div className="flex w-full flex-row items-center justify-center tablet:h-full tablet:w-auto tablet:flex-1 tablet:basis-0 tablet:overflow-hidden tablet:p-5">
            <div className="flex w-full flex-col items-start justify-center gap-6 tablet:h-full tablet:justify-between tablet:gap-0">
              <motion.div
                key={active}
                className="flex w-full flex-col items-start gap-4 tablet:gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={FADE}
              >
                <div className="flex w-full flex-col items-start justify-center gap-2">
                  <QuoteIcon className="size-20 text-white" fill="currentColor" />
                  <h4 className="font-serif text-[26px] leading-[28.6px] font-light tracking-[-1.3px] text-white tablet:text-[32px] tablet:leading-[35.2px] tablet:tracking-[-1.6px] desktop:text-[38px] desktop:leading-[41.8px] desktop:tracking-[-1.9px]">
                    {t.quote}
                  </h4>
                </div>
                <div className="flex w-full flex-col items-start gap-0.5">
                  <p className="font-sans text-[20px] leading-[26px] tracking-[-0.5px] text-white">{t.name}</p>
                  <p className="font-sans text-[17px] leading-[22.95px] tracking-[-0.34px] text-white opacity-70 tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
                    {t.role}
                  </p>
                </div>
              </motion.div>

              {/* Pager */}
              <div className="flex flex-row items-start gap-3" role="tablist" aria-label="Testimonials">
                {TESTIMONIALS.map((item, i) => (
                  <motion.button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Testimonial ${i + 1}: ${item.name}`}
                    onClick={() => setActive(i)}
                    className="flex size-[37px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-[rgba(255,255,255,0.5)] font-sans text-[20px] leading-[26px] tracking-[-0.5px] text-white"
                    initial={false}
                    animate={{ opacity: i === active ? 1 : 0.3, scale: 1 }}
                    whileHover={{ opacity: 1, scale: 1.05 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    {i + 1}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
