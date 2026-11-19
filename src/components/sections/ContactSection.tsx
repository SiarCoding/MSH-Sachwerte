"use client";

import type { FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * "Let’s discuss your next move" contact section (white).
 * Desktop 1440: section pad 80/40/140, container 1340 (pt 120, row, gap 100) with top hairline;
 * header 529 (pl 32, 60px Spectral h2 + 18px paragraph) | form 711 (2 cols 340, gap 30, rows 40/40/40/170/46).
 * Tablet: stacked (gap 60), form 800 wide (2 cols 385). Phone: single column form, 360 wide.
 * Fields are underline-style: TASA 15px, ls .75px, 1px bottom line. No backend.
 */

type SelectField = {
  name: string;
  placeholder: string;
  options: string[];
};

const selects: SelectField[] = [
  { name: "preferredContact", placeholder: "PREFERED CONTACT", options: ["Phone", "Email", "WhatsApp"] },
  {
    name: "lookingTo",
    placeholder: "I'M LOOKING TO",
    options: ["Buy a property", "Rent a property", "Sell a property", "Something else"],
  },
  {
    name: "location",
    placeholder: "SELECT LOCATION",
    options: ["Los Angeles", "Beverly Hills", "Santa Monica", "Newport Beach", "San Diego", "Somewhere else..."],
  },
];

const fieldBase =
  "w-full bg-transparent p-0 font-sans text-[15px] leading-[18px] tracking-[0.75px] text-ink outline-none placeholder:text-ink";
const fieldWrap =
  "relative flex w-full items-center overflow-hidden shadow-[inset_0_-1px_0_0_rgba(22,35,27,0.16)] transition-shadow duration-200 focus-within:shadow-[inset_0_-1px_0_0_rgba(8,8,8,0.6)]";

function TextInput({ name, placeholder, type = "text" }: { name: string; placeholder: string; type?: string }) {
  return (
    <div className={cn(fieldWrap, "h-10")}>
      <input name={name} type={type} placeholder={placeholder} aria-label={placeholder} className={cn(fieldBase, "h-full")} />
    </div>
  );
}

function Select({ field }: { field: SelectField }) {
  return (
    <div className={cn(fieldWrap, "h-10")}>
      <select
        name={field.name}
        defaultValue=""
        aria-label={field.placeholder}
        className={cn(fieldBase, "h-full cursor-pointer appearance-none pr-6")}
      >
        <option value="" disabled className="text-[rgba(0,0,0,0.4)]">
          {field.placeholder}
        </option>
        {field.options.map((option) => (
          <option key={option} value={option} className="text-black">
            {option}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2"
        fill="none"
        stroke="#999999"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 6 8 10.5 12.5 6" />
      </svg>
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

function SubmitButton() {
  return (
    <motion.button
      type="submit"
      initial="rest"
      animate="rest"
      whileHover="hover"
      variants={{ rest: { opacity: 1 }, hover: { opacity: 0.9 } }}
      transition={{ duration: 0.3, ease }}
      className="flex h-[46px] w-[250px] cursor-pointer items-center justify-between rounded-[40px] bg-ink py-[5px] pr-[5px] pl-6"
    >
      <span className="font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] text-white">Submit</span>
      <span className="flex size-9 items-center justify-center overflow-hidden rounded-[40px] bg-white text-ink">
        <motion.span
          className="flex items-center justify-center"
          variants={{
            rest: { rotate: 0, width: 20, height: 20 },
            hover: { rotate: 45, width: 28, height: 28 },
          }}
          transition={{ duration: 0.3, ease }}
        >
          <ArrowUpRightIcon className="size-full" />
        </motion.span>
      </span>
    </motion.button>
  );
}

export function ContactSection() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
  };

  return (
    <section className="relative z-[1] flex flex-col items-center bg-white px-[15px] pt-12 pb-40 tablet:px-10 tablet:pt-20 tablet:pb-[140px]">
      <div className="relative mx-auto flex w-full max-w-[1340px] flex-col items-start gap-20 pt-20 tablet:gap-[60px] tablet:pt-[120px] desktop:flex-row desktop:gap-[100px]">
        {/* top hairline */}
        <span aria-hidden="true" className="absolute top-0 left-0 h-px w-full bg-[rgba(22,35,27,0.16)]" />

        {/* header */}
        <div className="relative flex w-full flex-col items-start justify-center gap-3 overflow-hidden pl-[30px] tablet:w-auto tablet:pl-8 desktop:shrink-0 desktop:basis-[39.478%]">
          <h2 className="font-serif text-balance text-[40px] leading-[40px] font-light tracking-[-2.2px] text-ink tablet:text-[46px] tablet:leading-[46px] tablet:tracking-[-2.53px] desktop:text-[60px] desktop:leading-[60px] desktop:tracking-[-3.3px]">
            Let’s discuss your next move
          </h2>
          <p className="max-w-[400px] font-sans text-balance text-[17px] leading-[22.95px] tracking-[-0.34px] text-ink opacity-75 tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
            Share your details and we’ll connect with you to understand your goals, timeline, and the opportunities
            best suited to your next step.
          </p>
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 z-[1] h-full w-px bg-linear-to-b from-[rgba(0,0,0,0.25)] to-[rgba(0,0,0,0)]"
          />
        </div>

        {/* form */}
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-[30px] overflow-hidden tablet:grid tablet:max-w-[800px] tablet:grid-cols-2 desktop:max-w-none desktop:min-w-0 desktop:flex-1"
        >
          <TextInput name="name" placeholder="YOUR NAME" />
          <TextInput name="email" type="email" placeholder="YOUR EMAIL" />
          <TextInput name="phone" type="tel" placeholder="CONTACT NUMBER" />
          {selects.map((field) => (
            <Select key={field.name} field={field} />
          ))}
          <div className={cn(fieldWrap, "min-h-[170px] items-start tablet:col-span-2")}>
            <textarea
              name="enquiry"
              placeholder="YOUR ENQUIRY"
              aria-label="YOUR ENQUIRY"
              className={cn(fieldBase, "h-[170px] resize-y")}
            />
          </div>
          <div className="flex w-full flex-col items-start justify-center tablet:col-span-2">
            <SubmitButton />
          </div>
        </form>
      </div>
    </section>
  );
}
