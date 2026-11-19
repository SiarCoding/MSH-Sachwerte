import { cn } from "@/lib/utils";

/**
 * Interim word mark for MSH Sachwerte (final logo/brandbook still pending — briefing "offene Entscheidung 01").
 * "MSH" in Source Serif + gold hairline divider + letter-spaced "SACHWERTE" in Manrope.
 * Color follows `currentColor`; the divider is always gold (#B38A4A).
 */
export function MshLogo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className={cn("inline-flex items-center", lg ? "gap-[14px]" : "gap-[10px]", className)}>
      <span
        className={cn(
          "font-serif font-medium tracking-[0.02em]",
          lg ? "text-[40px] leading-[40px]" : "text-[25px] leading-[23px]",
        )}
      >
        MSH
      </span>
      <span aria-hidden="true" className={cn("w-px bg-sand", lg ? "h-[34px]" : "h-[20px]")} />
      <span
        className={cn(
          "font-sans font-semibold uppercase",
          lg ? "text-[13px] tracking-[0.32em]" : "text-[10.5px] tracking-[0.28em]",
        )}
      >
        Sachwerte
      </span>
    </span>
  );
}
