import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ScrollReveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: Props) {
  return (
    <ScrollReveal
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)]/40 px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)] animate-pulse-glow" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[var(--muted-foreground)] text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
