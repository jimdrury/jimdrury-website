import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";
import { AuroraBackground } from "@/components/aurora-background";
import { Badge } from "@/components/badge";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { Typography } from "@/components/typography";
import { formatCategoryLabel } from "@/lib/format-category-label";
import { cn } from "@/lib/utils";

export interface ArticleHeroProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  title: string;
  excerpt?: string;
  categories?: string[];
  publishedAt?: string;
  publishedLabel?: string;
  readTime?: number;
  markExcerptAsDescription?: boolean;
}

export const ArticleHero: FC<ArticleHeroProps> = ({
  src,
  alt,
  width,
  height,
  title,
  excerpt,
  categories,
  publishedAt,
  publishedLabel,
  readTime,
  markExcerptAsDescription = false,
}) => {
  const primaryCategory = categories?.find((value) => value.trim().length > 0);
  const readTimeLabel =
    typeof readTime === "number" && Number.isFinite(readTime)
      ? `${Math.max(1, Math.trunc(readTime))} MIN READ`
      : null;

  return (
    <header className="relative overflow-hidden bg-[var(--bg-void)]">
      <AuroraBackground variant="hero" />
      <div
        className={cn(
          "relative z-10 flex flex-col gap-5 py-10 md:py-14",
          HERO_CONTENT_INNER_CLASS,
        )}
      >
        <div className="flex flex-wrap items-center gap-3.5 font-[family-name:var(--font-jetbrains)] text-[14px]">
          <Link
            href="/blog"
            className="font-semibold text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
          >
            ← Back to Blog
          </Link>
          <span className="text-[var(--border-info)]">/</span>
          {publishedLabel && publishedAt ? (
            <time
              dateTime={publishedAt}
              itemProp="datePublished"
              className="text-[var(--text-muted)]"
            >
              {publishedLabel}
              {readTimeLabel ? `  ·  ${readTimeLabel}` : ""}
            </time>
          ) : readTimeLabel ? (
            <span className="text-[var(--text-muted)]">{readTimeLabel}</span>
          ) : null}
          {primaryCategory ? (
            <Badge>{formatCategoryLabel(primaryCategory)}</Badge>
          ) : null}
        </div>
        <Typography asChild size="6xl">
          <h1
            className="article-headline max-w-[1120px] !text-[var(--text-headline)]"
            itemProp="headline"
          >
            {title}
          </h1>
        </Typography>
        {excerpt ? (
          <div className="article-description max-w-[820px] text-balance">
            <Typography asChild size="xl">
              <p
                {...(markExcerptAsDescription
                  ? { itemProp: "description" }
                  : {})}
              >
                {excerpt}
              </p>
            </Typography>
          </div>
        ) : null}
        <div className="overflow-hidden rounded-[12px] bg-[var(--border-subtle)] p-px">
          <div className="h-[240px] overflow-hidden rounded-[11px] md:h-[420px] lg:h-[560px]">
            <Image
              src={src}
              alt={alt}
              width={width ?? 2592}
              height={height ?? 1120}
              sizes="100vw"
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <meta itemProp="image" content={src} />
      </div>
    </header>
  );
};
