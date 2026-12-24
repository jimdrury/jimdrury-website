import type { FC, ReactNode } from "react";
import {
  AuroraBackground,
  type AuroraVariant,
} from "@/components/aurora-background";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { Typography } from "@/components/typography";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  badge?: ReactNode;
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  filters?: ReactNode;
  variant?: AuroraVariant;
};

export const PageHeader: FC<PageHeaderProps> = ({
  badge,
  eyebrow,
  title,
  subtitle,
  filters,
  variant = "hero",
}) => {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--bg-void)]">
      <AuroraBackground variant={variant} />
      <div
        className={cn(
          "relative z-10 flex flex-col gap-5 py-12 md:py-14",
          HERO_CONTENT_INNER_CLASS,
        )}
      >
        {eyebrow ? (
          <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold tracking-[1.4px] text-[var(--text-accent-aa)]">
            {eyebrow}
          </p>
        ) : null}
        {badge}
        <Typography asChild size="7xl">
          <h1 className="max-w-[920px] !text-[var(--text-headline)]">
            {title}
          </h1>
        </Typography>
        {subtitle ? (
          <div className="max-w-2xl text-[var(--text-primary)]">{subtitle}</div>
        ) : null}
        {filters}
      </div>
    </section>
  );
};
