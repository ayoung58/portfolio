import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Gradient is confined to this small surface only
        primary:
          "bg-gradient-to-r from-accent-from to-accent-to text-[#05080a] shadow-sm hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-6px_var(--glow)] hover:brightness-110",
        outline:
          "border border-border bg-surface text-foreground hover:-translate-y-0.5 hover:border-accent-to hover:shadow-[0_8px_24px_-8px_var(--glow)]",
        ghost: "text-muted hover:text-foreground hover:bg-surface-2",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-9 px-4",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "outline", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
