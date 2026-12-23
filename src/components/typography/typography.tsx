"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { FC, ReactNode } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import type { TypographySize } from "./typography-size";

const typographySizeVariants = {
  xs: "font-[family-name:var(--font-instrument)] text-[14px] leading-[1.5] tracking-[0em] font-normal",
  sm: "font-[family-name:var(--font-instrument)] text-[15px] leading-[1.5] tracking-[0em] font-normal",
  base: "font-[family-name:var(--font-instrument)] text-[16px] leading-[1.55] tracking-[0em] font-normal",
  lg: "font-[family-name:var(--font-instrument)] text-[18px] leading-[1.55] tracking-[0em] font-medium",
  xl: "font-[family-name:var(--font-instrument)] text-[20px] leading-[1.5] tracking-[-0.2px] font-medium",
  "2xl":
    "font-[family-name:var(--font-bricolage)] text-[24px] leading-[1.2] tracking-[-0.4px] font-extrabold",
  "3xl":
    "font-[family-name:var(--font-bricolage)] text-[32px] leading-[1.12] tracking-[-0.8px] font-extrabold",
  "4xl":
    "font-[family-name:var(--font-bricolage)] text-[36px] leading-[1.08] tracking-[-1.2px] font-extrabold",
  "5xl":
    "font-[family-name:var(--font-bricolage)] text-[40px] leading-[1.08] tracking-[-1.2px] font-extrabold",
  "6xl":
    "font-[family-name:var(--font-bricolage)] text-[52px] leading-[1.02] tracking-[-1.9px] font-extrabold",
  "7xl":
    "font-[family-name:var(--font-bricolage)] text-[58px] leading-[1] tracking-[-2px] font-extrabold",
  "8xl":
    "font-[family-name:var(--font-bricolage)] text-[64px] leading-[0.99] tracking-[-2.2px] font-extrabold",
} satisfies Record<TypographySize, string>;

export const typographyVariants = cva("text-[var(--text-primary)]", {
  variants: {
    size: typographySizeVariants,
    textTransform: {
      none: "",
      uppercase: "uppercase",
      lowercase: "lowercase",
      capitalize: "capitalize",
    },
  },
  defaultVariants: {
    size: "base",
    textTransform: "none",
  },
});

/** Use with `asChild` + `<h1>`–`<h4>` when mirroring semantic heading scale (size picks weight). */
export const TYPOGRAPHY_HEADING_PRESETS: Record<
  "h1" | "h2" | "h3" | "h4",
  { size: TypographySize }
> = {
  h1: { size: "7xl" },
  h2: { size: "5xl" },
  h3: { size: "3xl" },
  h4: { size: "2xl" },
};

export interface TypographyProps
  extends Omit<ComponentPropsWithoutChildren<"p">, "className">,
    VariantProps<typeof typographyVariants> {
  children?: ReactNode;
  /**
   * Merge typography styles onto the single child element (Radix `Slot`).
   * Use for semantic headings/links: `<Typography asChild size="lg"><h2>…</h2></Typography>`.
   */
  asChild?: boolean;
}

export const Typography: FC<TypographyProps> = ({
  asChild = false,
  size,
  textTransform = "none",
  children,
  ...props
}) => {
  const resolvedSize = size ?? "base";

  const classes = typographyVariants({ size: resolvedSize, textTransform });

  if (asChild) {
    return (
      <Slot className={classes} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <p className={classes} {...props}>
      {children}
    </p>
  );
};
