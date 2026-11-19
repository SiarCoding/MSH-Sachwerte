"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Eyebrow } from "@/components/Eyebrow";
import { PillButton } from "@/components/PillButton";

type Metric = {
  amount: string;
  title: string;
  /** desktop/tablet height (bottom-aligned, staggered) */
  heightClass: string;
};

const metrics: Metric[] = [
  { amount: "18+", title: "expert personnel", heightClass: "tablet:h-[300px]" },
  { amount: "85%", title: "sold above asking", heightClass: "tablet:h-[330px]" },
  { amount: "350", title: "Homes sold", heightClass: "tablet:h-[360px]" },
  { amount: "$1.9B", title: "Closed sales volume", heightClass: "tablet:h-[390px]" },
];

function ParallaxPortrait() {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-53, 30]);

  return (
    <div
      ref={frameRef}
      className="relative aspect-[481/536] w-full overflow-hidden tablet:w-[85.02%] desktop:w-[78.08%]"
    >
      <motion.div className="absolute inset-x-0 top-0 h-[110.07%]" style={{ y }}>
        <Image
          src="/images/about-portrait.webp"
          alt="Ashford & Co. advisor portrait"
          fill
          sizes="(min-width: 1200px) 481px, (min-width: 810px) 37vw, 100vw"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

function MetricCard({ amount, title, heightClass }: Metric) {
  return (
    <div
      className={`flex h-[220px] min-w-0 flex-col items-start justify-between hairline [--hairline-w:0_0_0_1px] [--hairline:rgba(255,255,255,0.08)] bg-[linear-gradient(271deg,rgba(15,15,15,0)_0%,#0f0f0f_100%)] p-[20px] tablet:flex-1 ${heightClass}`}
    >
      <h2 className="font-serif text-[50px] leading-[51.25px] font-light tracking-[-2.75px] text-white tablet:text-[62px] tablet:leading-[63.55px] tablet:tracking-[-3.41px] desktop:text-[72px] desktop:leading-[73.8px] desktop:tracking-[-3.96px]">
        {amount}
      </h2>
      <p className="font-sans text-[13px] leading-[17.55px] tracking-[0.26px] text-white uppercase tablet:text-[15px] tablet:leading-[20.25px] tablet:tracking-[0.3px]">
        {title}
      </p>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative z-[1] flex flex-col items-center overflow-hidden bg-ink pt-[40px] tablet:px-[40px]">
      <div className="relative z-[1] flex w-full max-w-[1340px] flex-col items-center gap-[150px] overflow-hidden px-[15px] pt-[120px] pb-[100px] tablet:px-0">
        {/* top hairline */}
        <div aria-hidden="true" className="absolute top-0 left-0 h-px w-full bg-[rgba(255,255,255,0.15)]" />

        {/* Intro */}
        <div className="flex w-full flex-col items-start gap-[60px] overflow-hidden pt-[20px] tablet:flex-row tablet:gap-0 tablet:pt-[40px]">
          <div className="flex w-full shrink-0 items-start tablet:w-[45.97%]">
            <ParallaxPortrait />
          </div>

          <div className="relative flex w-full min-w-0 flex-col items-start gap-[70px] overflow-hidden pt-[28px] pl-[32px] tablet:flex-1">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 h-full w-[2px] bg-[linear-gradient(rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_90%)]"
            />
            <div className="flex w-full flex-col items-start gap-[28px]">
              <div className="flex w-full flex-col gap-[14px]">
                <Eyebrow>/ About us</Eyebrow>
                <h3 className="text-balance font-serif text-[40px] leading-[43.2px] font-light tracking-[-2px] text-white tablet:text-[44px] tablet:leading-[47.52px] tablet:tracking-[-2.2px] desktop:text-[50px] desktop:leading-[53px] desktop:tracking-[-2.5px]">
                  Ashford &amp; Co. is an agency delivering trusted luxury real estate expertise in California
                </h3>
              </div>
              <p className="w-full text-balance font-sans text-[17px] leading-[22.95px] tracking-[-0.34px] text-white opacity-80 tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:max-w-[640px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
                We represent buyers and sellers across prime markets, combining deep local knowledge with a highly
                personalized approach—ensuring every decision is informed and every transaction is handled with care.
                Clients work with us for clarity, discretion, and results.
              </p>
            </div>
            <PillButton href="/about" label="More about us" variant="dark" className="w-[275px]" />
          </div>
        </div>

        {/* Metrics */}
        <motion.div
          className="grid w-full grid-cols-2 gap-[20px] overflow-clip tablet:flex tablet:flex-row tablet:items-end tablet:gap-[16px] desktop:gap-[24px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {metrics.map((m) => (
            <MetricCard key={m.amount} {...m} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
