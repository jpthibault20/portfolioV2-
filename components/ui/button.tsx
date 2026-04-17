import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[0_8px_30px_-10px_color-mix(in_oklch,var(--primary)_70%,transparent)] hover:brightness-110 active:scale-[0.98]",
        outline:
          "border border-[var(--border)] bg-[var(--card)]/40 hover:bg-[var(--card)]/80 hover:border-[var(--primary)]/60 active:scale-[0.98]",
        ghost:
          "hover:bg-[var(--muted)]/60 text-[var(--foreground)] active:scale-[0.98]",
        gradient:
          "text-[var(--primary-foreground)] bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-[length:200%_200%] animate-gradient-shift shadow-[0_10px_40px_-12px_color-mix(in_oklch,var(--primary)_75%,transparent)] hover:brightness-110 active:scale-[0.98]",
        link:
          "text-[var(--primary)] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
