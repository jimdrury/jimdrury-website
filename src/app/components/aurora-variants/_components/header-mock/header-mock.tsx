import type { FC, ReactNode } from "react";
import {
  AuroraBackground,
  type AuroraVariant,
} from "@/components/aurora-background";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { Typography } from "@/components/typography";
import { cn } from "@/lib/utils";

type HeaderMockTone = "dark" | "inverse";

const FLAT_GRAIN_IMAGE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='80' height='80' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

export interface HeaderMockProps {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  variant?: AuroraVariant;
  seed?: number;
  tone?: HeaderMockTone;
  scrim?: boolean;
  flat?: boolean;
}

export const HeaderMock: FC<HeaderMockProps> = ({
  eyebrow,
  title,
  subtitle,
  variant = "hero",
  seed = 0,
  tone = "dark",
  scrim = false,
  flat = false,
}) => {
  const inverse = tone === "inverse";

  return (
    <section
      data-preview-banner=""
      className={cn(
        "relative w-full overflow-hidden",
        flat ? "bg-[#001d29]" : inverse ? "bg-[#fe6700]" : "bg-[#000f1b]",
      )}
    >
      {flat ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(#002934_1px,transparent_1px),linear-gradient(90deg,#002934_1px,transparent_1px)] [background-size:28px_28px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{ backgroundImage: FLAT_GRAIN_IMAGE }}
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1 bg-[#fe6700]"
          />
        </>
      ) : (
        <AuroraBackground variant={variant} seed={seed} />
      )}
      {scrim ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#fe6700_0,#fe6700_max(58%,calc(4.5rem+42rem+1rem)),rgba(254,103,0,0.75)_max(72%,calc(4.5rem+42rem+7rem)),transparent_100%)] max-md:bg-[linear-gradient(180deg,#fe6700_0%,#fe6700_78%,rgba(254,103,0,0.55)_100%)]"
        />
      ) : null}
      <div
        className={cn(
          "relative z-10 flex flex-col gap-5 py-12 md:py-14",
          HERO_CONTENT_INNER_CLASS,
        )}
      >
        <p
          className={cn(
            "font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold tracking-[1.4px]",
            inverse ? "text-[#000000]" : "text-[#ffbd78]",
          )}
        >
          {eyebrow}
        </p>
        <Typography asChild size="7xl">
          <h2
            className={cn(
              "max-w-[920px]",
              inverse ? "!text-[#000f1b]" : "!text-[#fe6700]",
            )}
          >
            {title}
          </h2>
        </Typography>
        {subtitle ? (
          <div
            className={cn(
              "max-w-2xl",
              inverse ? "text-[#000f1b]" : "text-[#fffaf3]",
            )}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    </section>
  );
};
