import Image from "next/image";
import Link from "next/link";
import type { FC, ReactNode } from "react";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Typography } from "@/components/typography";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { formatCategoryLabel } from "@/lib/format-category-label";
import { cn } from "@/lib/utils";

export type BlogCardDensity = "default" | "compact" | "featured" | "magazine";

export interface BlogCardProps
  extends ComponentPropsWithoutChildren<"article"> {
  children?: ReactNode;
  href?: string;
  title: string;
  category?: string;
  excerpt?: string;
  date?: string;
  dateTime?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageLoading?: "eager" | "lazy";
  imageFetchPriority?: "high" | "low" | "auto";
  density?: BlogCardDensity;
  indexLabel?: string;
}

export const BlogCard: FC<BlogCardProps> = ({
  className,
  href,
  title,
  category,
  excerpt,
  date,
  dateTime,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  imageLoading = "lazy",
  imageFetchPriority = "auto",
  density = "default",
  indexLabel,
  children,
  ...props
}) => {
  const isFeatured = density === "featured";
  const isCompact = density === "compact";
  const isMagazine = density === "magazine";
  const showExcerpt = Boolean(excerpt) && (isFeatured || isMagazine);
  const imageHeightClass = isMagazine
    ? "h-[220px] w-full duo:h-[236px] lg:h-[410px]"
    : isFeatured
      ? "h-[220px] w-full duo:h-[280px] duo:w-[419px] lg:h-[344px] lg:w-[632px]"
      : isCompact
        ? "h-[82px] w-full"
        : "h-[200px] w-full md:h-[229px]";

  const image = imageSrc ? (
    <div
      className={cn(
        "overflow-hidden rounded-[12px] bg-[var(--border-subtle)] p-px",
        imageHeightClass,
      )}
    >
      <div className="h-full overflow-hidden rounded-[11px]">
        <Image
          src={imageSrc}
          alt={imageAlt ?? title}
          width={imageWidth ?? 1600}
          height={imageHeight ?? 1000}
          sizes={
            isFeatured || isMagazine
              ? "(min-width: 1024px) 632px, (min-width: 951px) 419px, 100vw"
              : isCompact
                ? "(min-width: 1024px) 384px, 100vw"
                : "(min-width: 768px) 33vw, 100vw"
          }
          priority={imageFetchPriority === "high" || imageLoading === "eager"}
          loading={imageLoading}
          fetchPriority={imageFetchPriority}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  ) : null;

  const meta = (
    <div className="flex flex-wrap items-center gap-2.5">
      {indexLabel ? (
        <span className="font-[family-name:var(--font-jetbrains)] text-[14px] font-bold text-[var(--text-headline)]">
          {indexLabel}
        </span>
      ) : null}
      {category ? <Badge>{formatCategoryLabel(category)}</Badge> : null}
      {date ? (
        <time
          dateTime={dateTime}
          itemProp="datePublished"
          className="font-[family-name:var(--font-jetbrains)] text-[14px] text-[var(--text-muted)]"
        >
          {date}
        </time>
      ) : null}
    </div>
  );

  const heading = (
    <h2
      itemProp="headline"
      className={cn(
        "font-[family-name:var(--font-bricolage)] font-extrabold tracking-[-1.1px] text-[var(--text-primary)]",
        isMagazine
          ? "text-[32px] leading-[1.08] md:text-[38px] duo:text-[26px] duo:leading-[1.13] lg:text-[38px] lg:leading-[1.08]"
          : isFeatured
            ? "text-[32px] leading-[1.08] md:text-[38px]"
            : isCompact
              ? "text-[18px] leading-[1.2]"
              : "text-[24px] leading-[1.15]",
      )}
    >
      {href ? (
        <Link
          href={href}
          itemProp="url"
          className="focus-visible:focus-ring-sm before:absolute before:inset-0 before:z-10 before:block before:content-['']"
        >
          {title}
          <span className="sr-only"> — read the article</span>
        </Link>
      ) : (
        title
      )}
    </h2>
  );

  return (
    <article
      className={cn(
        "relative flex h-full flex-col text-[var(--text-primary)]",
        isFeatured
          ? "gap-8 duo:flex-row-reverse duo:items-center duo:gap-12 lg:flex-row"
          : "gap-4",
        className,
      )}
      itemScope
      itemType="https://schema.org/BlogPosting"
      {...props}
    >
      {children ? (
        children
      ) : (
        <>
          {isFeatured ? null : image}
          <div
            className={cn(
              "flex min-w-0 flex-1 flex-col",
              isFeatured ? "gap-4 duo:max-w-[420px] lg:max-w-[616px]" : "gap-3",
            )}
          >
            {meta}
            {heading}
            {showExcerpt ? (
              <div className="line-clamp-4 text-pretty">
                <Typography size="base" asChild>
                  <p
                    itemProp="description"
                    className="text-[var(--text-secondary)]"
                  >
                    {excerpt}
                  </p>
                </Typography>
              </div>
            ) : excerpt ? (
              <meta itemProp="description" content={excerpt} />
            ) : null}
            {isFeatured && href ? (
              <Button asChild className="relative z-20 w-fit">
                <Link href={href}>Read featured post →</Link>
              </Button>
            ) : null}
            {isMagazine && href ? (
              <p className="font-[family-name:var(--font-instrument)] text-[16px] font-bold text-[var(--text-accent-aa)]">
                Read the full post →
              </p>
            ) : null}
            {!isFeatured && !isMagazine && !isCompact && href ? (
              <div className="mt-auto flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                <span className="font-[family-name:var(--font-instrument)] text-[15px] font-semibold text-[var(--text-accent-aa)]">
                  Read post
                </span>
                <span aria-hidden className="text-[var(--text-accent-aa)]">
                  →
                </span>
              </div>
            ) : null}
          </div>
          {isFeatured ? image : null}
        </>
      )}
    </article>
  );
};
