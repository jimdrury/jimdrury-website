import { format } from "date-fns/format";
import { isValid } from "date-fns/isValid";
import { parseISO } from "date-fns/parseISO";
import type { FC } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export interface ArticleStatsProps
  extends ComponentPropsWithoutChildren<"div"> {
  categories?: string[];
  publishedAt?: string;
  readTime?: number;
  includeDateMicrodata?: boolean;
}

const formatDateTime = (value: string | undefined): string | null => {
  if (!value) {
    return null;
  }

  const date = parseISO(value);
  if (!isValid(date)) {
    return null;
  }

  return format(date, "MMM d, yyyy").toUpperCase();
};

export const ArticleStats: FC<ArticleStatsProps> = ({
  categories: _categories,
  publishedAt,
  readTime,
  includeDateMicrodata = false,
  className,
  ...props
}) => {
  const publishedLabel = formatDateTime(publishedAt);
  const readTimeLabel =
    typeof readTime === "number" && Number.isFinite(readTime)
      ? `${Math.max(1, Math.trunc(readTime))} MIN READ`
      : null;

  if (!publishedLabel && !readTimeLabel) {
    return null;
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[1.5px] text-[var(--fg-secondary)] md:text-xs",
        className,
      )}
      {...props}
    >
      {publishedLabel && publishedAt ? (
        <time
          dateTime={publishedAt}
          {...(includeDateMicrodata ? { itemProp: "datePublished" } : {})}
        >
          {publishedLabel}
        </time>
      ) : null}
      {publishedLabel && readTimeLabel ? (
        <span aria-hidden className="text-[#666]">
          .
        </span>
      ) : null}
      {readTimeLabel ? <span>{readTimeLabel}</span> : null}
    </div>
  );
};
