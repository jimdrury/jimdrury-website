import { format } from "date-fns/format";
import { isValid } from "date-fns/isValid";
import { parseISO } from "date-fns/parseISO";
import type { FC, ReactNode } from "react";
import { Link } from "@/components/link";
import { getSafeHref } from "@/lib/assert-safe-href";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export type CareerHistoryColour =
  "yellow" | "blue" | "green" | "pink" | "orange" | "purple";

export interface CareerHistoryItemProps
  extends ComponentPropsWithoutChildren<"div"> {
  from: string;
  to?: string;
  role: string;
  company: string;
  companyWebsiteUrl?: string;
  colour?: CareerHistoryColour;
  description: ReactNode;
  variant?: "ledger" | "full";
}

const formatDateLabel = (value: string): string => {
  const normalized = value.trim();
  if (!normalized) {
    return value;
  }

  const parsed = parseISO(normalized);
  if (!isValid(parsed)) {
    return normalized;
  }

  return format(parsed, "yyyy");
};

export const CareerHistoryItem: FC<CareerHistoryItemProps> = ({
  from,
  to,
  role,
  company,
  companyWebsiteUrl,
  description,
  variant = "ledger",
  className,
  ...props
}) => {
  const fromLabel = formatDateLabel(from);
  const toLabel = to?.trim() ? formatDateLabel(to) : "present";
  const safeCompanyWebsiteUrl = getSafeHref(companyWebsiteUrl);

  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-b border-[var(--border-subtle)] py-5",
        className,
      )}
      itemScope
      itemType="https://schema.org/OrganizationRole"
      {...props}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3
            itemProp="roleName"
            className="font-[family-name:var(--font-bricolage)] text-[22px] font-extrabold text-[var(--text-primary)]"
          >
            {role}
          </h3>
          <p className="mt-1 font-[family-name:var(--font-instrument)] text-[15px] text-[var(--text-headline)]">
            {safeCompanyWebsiteUrl ? (
              <Link
                href={safeCompanyWebsiteUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--text-headline)] no-underline hover:text-[var(--text-accent-aa)]"
              >
                {company}
              </Link>
            ) : (
              company
            )}
          </p>
        </div>
        <p className="shrink-0 font-[family-name:var(--font-jetbrains)] text-[14px] text-[var(--text-muted)]">
          {fromLabel} – {toLabel}
        </p>
      </div>
      {variant === "full" ? (
        <div className="richtext-external-link-indicator max-w-[70ch] text-pretty font-[family-name:var(--font-instrument)] text-[15px] leading-relaxed text-[var(--text-secondary)] [&_p]:m-0 [&_p+p]:mt-2">
          {description}
        </div>
      ) : (
        <div className="sr-only">{description}</div>
      )}
    </div>
  );
};
