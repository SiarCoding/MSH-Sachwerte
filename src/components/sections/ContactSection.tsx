"use client";

import { useId } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Contact / lead qualification section (cream).
 * Desktop 1440: section pad 80/40/140, container 1340 (pt 120, row, gap 100) with top hairline;
 * header 529 (pl 32, 60px serif h2 + 18px paragraph + WhatsApp outline pill) | form (2 cols, gap 30).
 * Tablet: stacked (gap 60), form 800 wide (2 cols). Phone: single column form.
 * Fields are underline-style: Manrope 15px uppercase, ls .75px, 1px bottom line. Labels are real
 * <label>s (visually hidden); the visible uppercase text is the placeholder / empty option. No backend.
 */

type SelectField = {
  name: string;
  label: string;
  placeholder: string;
  options: string[];
  className?: string;
};

const berufsgruppe: SelectField = {
  name: "berufsgruppe",
  label: "Berufsgruppe",
  placeholder: "BERUFSGRUPPE",
  options: ["Ärztin/Arzt", "Apothekerin/Apotheker", "Unternehmerin/Unternehmer", "Führungskraft", "Sonstige"],
};

const investitionsziel: SelectField = {
  name: "investitionsziel",
  label: "Investitionsziel",
  placeholder: "INVESTITIONSZIEL",
  options: ["Vermögensaufbau", "Altersvorsorge", "Laufende Erträge", "Steuerliche Gestaltung prüfen", "Noch offen"],
};

const produktart: SelectField = {
  name: "produktart",
  label: "Produktart (optional)",
  placeholder: "PRODUKTART (OPTIONAL)",
  options: ["Denkmal", "Neubau & QNG", "Bestand", "Noch offen"],
};

const investitionsrahmen: SelectField = {
  name: "investitionsrahmen",
  label: "Investitionsrahmen",
  placeholder: "INVESTITIONSRAHMEN",
  options: ["bis 250.000 €", "250.000–500.000 €", "500.000–1 Mio. €", "über 1 Mio. €"],
  className: "tablet:col-span-2",
};

const fieldBase =
  "w-full bg-transparent p-0 font-sans text-[15px] leading-[18px] tracking-[0.75px] text-ink outline-none placeholder:text-ink";
const fieldWrap =
  "relative flex w-full items-center overflow-hidden shadow-[inset_0_-1px_0_0_rgba(11,31,54,0.14)] transition-shadow duration-200 focus-within:shadow-[inset_0_-1px_0_0_rgba(11,31,54,0.6)]";

function TextInput({
  name,
  label,
  placeholder,
  type = "text",
  required = false,
  autoComplete,
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  return (
    <div className={cn(fieldWrap, "h-10")}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className={cn(fieldBase, "h-full")}
      />
    </div>
  );
}

function Select({ field }: { field: SelectField }) {
  const id = useId();
  return (
    <div className={cn(fieldWrap, "h-10", field.className)}>
      <label htmlFor={id} className="sr-only">
        {field.label}
      </label>
      <select
        id={id}
        name={field.name}
        defaultValue=""
        title={field.label}
        className={cn(fieldBase, "h-full cursor-pointer appearance-none truncate pr-6")}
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

function PrivacyCheckbox() {
  const id = useId();
  return (
    <div className="flex w-full items-start gap-3 tablet:col-span-2">
      <span className="relative mt-px flex size-4 shrink-0">
        <input
          id={id}
          type="checkbox"
          name="datenschutz"
          required
          className="peer size-4 cursor-pointer appearance-none rounded-[2px] border border-[rgba(11,31,54,0.3)] bg-transparent outline-none transition-colors duration-200 checked:border-ink focus-visible:border-ink"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="pointer-events-none absolute inset-0 size-4 text-ink opacity-0 transition-opacity duration-200 peer-checked:opacity-100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 8.25 6.75 11 12 5.5" />
        </svg>
      </span>
      <label htmlFor={id} className="cursor-pointer font-sans text-[13px] leading-[18px] text-ink opacity-80">
        Ich habe die{" "}
        <Link href="/datenschutz" className="underline underline-offset-2 transition-opacity hover:opacity-70">
          Datenschutzerklärung
        </Link>{" "}
        gelesen und stimme der Verarbeitung meiner Angaben zur Kontaktaufnahme zu.*
      </label>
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
      <span className="font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] text-white">Anfrage senden</span>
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
  const messageId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
  };

  return (
    <section className="relative z-[1] flex flex-col items-center bg-cream px-[15px] pt-12 pb-40 tablet:px-10 tablet:pt-20 tablet:pb-[140px]">
      <div className="relative mx-auto flex w-full max-w-[1340px] flex-col items-start gap-20 pt-20 tablet:gap-[60px] tablet:pt-[120px] desktop:flex-row desktop:gap-[100px]">
        {/* top hairline */}
        <span aria-hidden="true" className="absolute top-0 left-0 h-px w-full bg-[rgba(11,31,54,0.14)]" />

        {/* header */}
        <div className="relative flex w-full flex-col items-start justify-center gap-3 overflow-hidden pl-[30px] tablet:w-auto tablet:pl-8 desktop:shrink-0 desktop:basis-[39.478%]">
          <h2 className="font-serif text-balance text-[40px] leading-[40px] font-light tracking-[-2.2px] text-ink tablet:text-[46px] tablet:leading-[46px] tablet:tracking-[-2.53px] desktop:text-[60px] desktop:leading-[60px] desktop:tracking-[-3.3px]">
            Lassen Sie uns über Ihre Strategie sprechen.
          </h2>
          <p className="max-w-[400px] font-sans text-balance text-[17px] leading-[22.95px] tracking-[-0.34px] text-ink opacity-75 tablet:text-[14px] tablet:leading-[18.9px] tablet:tracking-[-0.28px] desktop:text-[18px] desktop:leading-[24.3px] desktop:tracking-[-0.36px]">
            Teilen Sie uns kurz Ihre Ausgangssituation mit. Jacek Wnuk meldet sich persönlich für ein unverbindliches
            Erstgespräch.
          </p>
          <a
            href="#whatsapp"
            className="mt-3 inline-flex h-[46px] items-center rounded-[100px] border border-[rgba(11,31,54,0.2)] px-6 font-sans text-[17px] leading-[22.1px] tracking-[-0.17px] whitespace-nowrap text-ink transition-opacity duration-200 hover:opacity-85"
          >
            Direkt per WhatsApp
          </a>
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 z-[1] h-full w-px bg-linear-to-b from-[rgba(0,0,0,0.25)] to-[rgba(0,0,0,0)]"
          />
        </div>

        {/* form */}
        <form
          onSubmit={handleSubmit}
          aria-label="Kontaktanfrage"
          className="flex w-full flex-col gap-[30px] overflow-hidden tablet:grid tablet:max-w-[800px] tablet:grid-cols-2 desktop:max-w-none desktop:min-w-0 desktop:flex-1"
        >
          <TextInput name="name" label="Name (Pflichtfeld)" placeholder="NAME*" required autoComplete="name" />
          <TextInput
            name="email"
            type="email"
            label="E-Mail (Pflichtfeld)"
            placeholder="E-MAIL*"
            required
            autoComplete="email"
          />
          <TextInput
            name="telefon"
            type="tel"
            label="Telefon (optional)"
            placeholder="TELEFON (OPTIONAL)"
            autoComplete="tel"
          />
          <Select field={berufsgruppe} />
          <Select field={investitionsziel} />
          <Select field={produktart} />
          <Select field={investitionsrahmen} />
          <div className={cn(fieldWrap, "min-h-[170px] items-start tablet:col-span-2")}>
            <label htmlFor={messageId} className="sr-only">
              Ihre Nachricht
            </label>
            <textarea
              id={messageId}
              name="nachricht"
              placeholder="IHRE NACHRICHT"
              className={cn(fieldBase, "h-[170px] resize-y")}
            />
          </div>
          <PrivacyCheckbox />
          <div className="flex w-full flex-col items-start justify-center tablet:col-span-2">
            <SubmitButton />
          </div>
        </form>
      </div>
    </section>
  );
}
