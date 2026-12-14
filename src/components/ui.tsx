import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { ArrowRight } from "./icons";

export function Eyebrow({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.3em] sm:text-xs",
        dark ? "text-apricot" : "text-caramel-deep",
        className,
      )}
    >
      <span className="inline-block h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

type BtnVariant = "ink" | "caramel" | "cream" | "outline" | "outlineLight";

const variants: Record<BtnVariant, string> = {
  ink: "bg-ink text-cream hover:bg-caramel-deep",
  caramel: "bg-caramel-deep text-cream hover:bg-ink",
  cream: "bg-cream text-ink hover:bg-sand",
  outline: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-cream",
  outlineLight: "border border-cream/50 text-cream hover:bg-cream hover:text-ink",
};

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  arrow?: boolean;
}

export function Btn({
  variant = "ink",
  arrow = true,
  className,
  children,
  ...props
}: BtnProps) {
  return (
    <button
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
      {arrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  dark = false,
  align = "left",
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <Eyebrow dark={dark} className={cn(align === "center" && "justify-center")}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={cn(
          "mt-4 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl",
          dark ? "text-cream" : "text-ink",
        )}
      >
        {title}
      </h2>
      {sub && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-cream/70" : "text-cocoa")}>
          {sub}
        </p>
      )}
    </div>
  );
}
