import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[var(--primary)]/15 text-[var(--primary)] border-[var(--primary)]/25",
        accent:
          "border-transparent bg-[var(--accent)]/15 text-[var(--accent)] border-[var(--accent)]/25",
        outline:
          "border-[var(--border)] text-[var(--muted-foreground)] bg-[var(--muted)]/40",
        solid:
          "border-transparent bg-[var(--primary)] text-[var(--primary-foreground)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
