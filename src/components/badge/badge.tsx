import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { FC, ReactNode } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex max-w-full min-w-0 items-center justify-center rounded-[4px] bg-[color-mix(in_srgb,var(--action-primary)_12%,transparent)] px-[9px] py-[3px] font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold uppercase leading-none tracking-[0.08em] text-[var(--text-accent-aa)]",
  {
    variants: {
      variant: {
        primary: "",
        secondary:
          "bg-[var(--bg-card)] text-[var(--text-secondary)] outline outline-1 outline-[var(--border-subtle)]",
        tertiary: "bg-[var(--bg-canvas)] text-[var(--text-secondary)]",
        highlight: "",
        dark: "bg-[var(--bg-void)] text-[var(--text-primary)]",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export interface BadgeProps
  extends ComponentPropsWithoutChildren<"span">,
    VariantProps<typeof badgeVariants> {
  children?: ReactNode;
  asChild?: boolean;
}

export const Badge: FC<BadgeProps> = ({
  asChild,
  className,
  variant,
  children,
  ...props
}) => {
  const styles = cn(badgeVariants({ variant }), className);
  const Comp = asChild ? Slot : "span";

  return (
    <Comp className={styles} {...props}>
      {children}
    </Comp>
  );
};
