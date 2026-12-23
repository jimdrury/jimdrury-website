"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { FC, ReactNode } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-8)] font-[family-name:var(--font-instrument)] text-base font-bold tracking-normal transition-[background-color,color,opacity] focus-visible:focus-ring",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--action-primary)] text-[var(--action-primary-text)] hover:bg-[var(--action-primary-hover)] active:bg-[var(--action-primary-active)]",
        secondary:
          "bg-[var(--action-secondary)] text-[var(--action-secondary-text)] hover:opacity-90",
        tertiary:
          "bg-[var(--bg-card)] text-[var(--text-primary)] outline outline-1 outline-[var(--border-subtle)] hover:bg-[var(--bg-canvas)]",
        highlight:
          "bg-[var(--action-primary)] text-[var(--action-primary-text)] hover:bg-[var(--action-primary-hover)]",
        dark: "bg-[var(--bg-void)] text-[var(--text-primary)] hover:bg-[var(--bg-card)]",
        ghost:
          "bg-transparent text-[var(--text-primary)] hover:text-[var(--text-accent-aa)]",
      },
      size: {
        default: "px-7 py-[15px]",
        small: "px-4 py-2 text-sm",
      },
      expand: {
        true: "z-10 before:pointer-events-auto before:absolute before:inset-0 before:z-10 before:block before:content-['']",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      expand: false,
    },
  },
);

export interface ButtonProps
  extends ComponentPropsWithoutChildren<"button">,
    VariantProps<typeof buttonVariants> {
  children?: ReactNode;
  asChild?: boolean;
  expand?: boolean;
}

export const Button: FC<ButtonProps> = ({
  asChild,
  className,
  variant,
  size,
  children,
  expand = false,
  ...props
}) => {
  const classes = cn(buttonVariants({ variant, size, expand }), className);

  const Component = asChild ? Slot : "button";

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
};
