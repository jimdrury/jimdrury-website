import NextImage from "next/image";
import type { FC, ReactNode } from "react";
import { AuroraBackground } from "@/components/aurora-background";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

/** Horizontal max width + gutters; keep in sync with content regions (e.g. content band). */
export const HERO_CONTENT_INNER_CLASS =
  "mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-[72px]";

/** Storyblok portrait crops; keep the rendered frame on the same ratio. */
export const HERO_PORTRAIT_FRAME = {
  default: { width: 1280, height: 1104 },
  compact: { width: 1280, height: 840 },
} as const;

export type HeroDensity = "default" | "compact";

export interface HeroProofItem {
  label: string;
  value: string;
}

export interface HeroProps
  extends Omit<ComponentPropsWithoutChildren<"section">, "title"> {
  badge?: ReactNode;
  eyebrow?: string;
  title: ReactNode;
  blurb: ReactNode;
  portraitSrc?: string;
  portraitAlt?: string;
  portraitWidth?: number;
  portraitHeight?: number;
  portraitObjectPosition?: string;
  density?: HeroDensity;
  actions?: ReactNode;
  proofItems?: HeroProofItem[];
}

export const Hero: FC<HeroProps> = ({
  badge,
  eyebrow,
  title,
  blurb,
  portraitSrc,
  portraitAlt,
  portraitWidth,
  portraitHeight,
  portraitObjectPosition,
  density = "default",
  actions,
  proofItems,
  className,
  ...props
}) => {
  const isCompact = density === "compact";

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden bg-[var(--bg-void)] text-[var(--text-primary)]",
        className,
      )}
      {...props}
    >
      <AuroraBackground variant="hero" />
      <div
        className={cn(
          "relative z-10 flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14",
          isCompact ? "lg:py-12" : "lg:py-14",
          HERO_CONTENT_INNER_CLASS,
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-5 lg:max-w-[580px] lg:gap-[26px]">
          {eyebrow ? (
            <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-medium tracking-[1.4px] text-[var(--text-accent-aa)]">
              {eyebrow}
            </p>
          ) : null}
          {badge ? <div className="flex flex-wrap">{badge}</div> : null}
          <div className="text-balance text-[var(--text-headline)] [&_h1]:text-[var(--text-headline)]">
            {title}
          </div>
          <div className="max-w-[530px] text-pretty font-[family-name:var(--font-instrument)] text-[16px] leading-[1.55] text-[var(--text-primary)] md:text-[18px] [&_p]:m-0 [&_p+p]:mt-3">
            {blurb}
          </div>
          {actions ? (
            <div className="flex flex-wrap items-center gap-6">{actions}</div>
          ) : null}
        </div>
        {portraitSrc ? (
          <div className="w-full shrink-0 lg:w-[640px]">
            <div className="overflow-hidden rounded-[12px] bg-[var(--border-subtle)] p-px">
              <div className="overflow-hidden rounded-[11px] bg-[var(--bg-deep)]">
                <NextImage
                  src={portraitSrc}
                  alt={portraitAlt ?? ""}
                  width={portraitWidth ?? 640}
                  height={portraitHeight ?? 552}
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className={cn(
                    "h-auto w-full object-cover",
                    isCompact ? "aspect-[1280/840]" : "aspect-[1280/1104]",
                  )}
                  style={
                    portraitObjectPosition
                      ? { objectPosition: portraitObjectPosition }
                      : undefined
                  }
                  priority
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
      {proofItems && proofItems.length > 0 ? (
        <div className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-void)]">
          <ul
            className={cn(
              "flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between",
              HERO_CONTENT_INNER_CLASS,
            )}
          >
            {proofItems.map((item) => (
              <li
                key={`${item.label}-${item.value}`}
                className="flex items-center gap-2.5"
              >
                <span className="font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold text-[var(--text-headline)]">
                  {item.label}
                </span>
                <span className="font-[family-name:var(--font-instrument)] text-[15px] font-medium text-[var(--text-primary)]">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
};
