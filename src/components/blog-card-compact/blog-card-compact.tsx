import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";
import { Badge } from "@/components/badge";
import { Typography } from "@/components/typography";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { formatCategoryLabel } from "@/lib/format-category-label";
import { cn } from "@/lib/utils";

export interface BlogCardCompactProps
  extends ComponentPropsWithoutChildren<"article"> {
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
}

export const BlogCardCompact: FC<BlogCardCompactProps> = ({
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
  ...props
}) => {
  const titleNode = href ? (
    <Link
      href={href}
      className="focus-visible:focus-ring-sm before:absolute before:inset-0 before:z-10 before:block before:content-['']"
    >
      {title}
      <span className="sr-only"> — read the article</span>
    </Link>
  ) : (
    title
  );

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]",
        className,
      )}
      {...props}
    >
      {imageSrc ? (
        <div className="relative w-full shrink-0">
          <div className="h-[140px] w-full overflow-hidden bg-[var(--bg-deep)]">
            <Image
              src={imageSrc}
              alt={imageAlt ?? title}
              width={imageWidth ?? 1600}
              height={imageHeight ?? 1000}
              loading={imageLoading}
              fetchPriority={imageFetchPriority}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          {category ? (
            <Badge
              variant="highlight"
              className="absolute bottom-[-10px] left-4 z-10"
            >
              {formatCategoryLabel(category)}
            </Badge>
          ) : null}
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {imageSrc ? (
          <div className="h-0.5 shrink-0" aria-hidden />
        ) : category ? (
          <Badge variant="highlight" className="w-fit">
            {formatCategoryLabel(category)}
          </Badge>
        ) : null}
        {date ? (
          <time
            dateTime={dateTime}
            className="font-[family-name:var(--font-jetbrains)] text-[12px] font-bold tracking-[1.5px] text-[var(--text-muted)]"
          >
            {date}
          </time>
        ) : null}
        <h3 className="line-clamp-2 font-[family-name:var(--font-bricolage)] text-[22px] font-extrabold leading-[30px] text-[var(--text-primary)]">
          {titleNode}
        </h3>
        {excerpt ? (
          <Typography size="sm" asChild>
            <p className="line-clamp-3 text-[var(--text-secondary)]">
              {excerpt}
            </p>
          </Typography>
        ) : null}
      </div>
    </article>
  );
};
