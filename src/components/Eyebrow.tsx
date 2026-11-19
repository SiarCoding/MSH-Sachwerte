import { cn } from "@/lib/utils";

/**
 * Two label styles used on the page:
 *
 * 1) <Eyebrow> — the sand "/ ABOUT US" kicker above headings.
 *    TASA 13px / 15px, ls 0.52px, uppercase, color #B59A73 (rgb 230,189,151), wrapper opacity .8
 *    (desktop & mobile identical)
 *
 * 2) <SectionRule> — full-width label row with a 1px top hairline, e.g. "EVERY MOVE MATTERS",
 *    "WHAT OUR CLIENTS SAY". Row: padding-top 30px, height 48px. Text: TASA 15px / 18px,
 *    ls 0.3px, uppercase, opacity .8. Hairline: light rgba(11,31,54,0.14) | dark rgba(255,255,255,.1)
 */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-sans text-[13px] leading-[15px] tracking-[0.52px] text-sand uppercase opacity-80",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionRule({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full items-center border-t pt-[30px]",
        tone === "light" ? "border-[rgba(11,31,54,0.14)] text-ink" : "border-[rgba(255,255,255,0.1)] text-white",
        className,
      )}
    >
      <p className="font-sans text-[15px] leading-[18px] tracking-[0.3px] uppercase opacity-80">{children}</p>
    </div>
  );
}
