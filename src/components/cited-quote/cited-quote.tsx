import Link from "next/link";
import type { FC, ReactNode } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export interface CitedQuoteProps
  extends ComponentPropsWithoutChildren<"figure"> {
  quote: ReactNode;
  citation: string;
  citation_context?: string;
  href?: string;
}

const BADGE_CLASS =
  "inline-flex shrink-0 items-center whitespace-nowrap rounded-[4px] bg-[var(--bg-canvas)] px-[9px] py-[3px] font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold text-[var(--text-secondary)]";

export const CitedQuote: FC<CitedQuoteProps> = ({
  quote,
  citation,
  citation_context,
  href,
  className,
  ...props
}) => {
  const badge = href ? (
    <Link
      href={href}
      className={cn(
        BADGE_CLASS,
        "hover:text-[var(--text-primary)] focus-visible:focus-ring-sm",
      )}
    >
      CITED POST
    </Link>
  ) : (
    <span className={BADGE_CLASS}>CITED POST</span>
  );

  return (
    <figure
      className={cn(
        "relative w-full overflow-hidden rounded-[8px] bg-[var(--bg-void)] py-[14px] pr-4 pl-4 md:py-[18px] md:pr-[22px] md:pl-[22px] lg:py-[22px] lg:pr-[26px] lg:pl-[26px]",
        className,
      )}
      itemScope
      itemType="https://schema.org/Quotation"
      {...props}
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-[3px] bg-[var(--action-primary)] md:w-1"
      />
      <div className="flex flex-col gap-1.5 md:gap-2 lg:gap-[14px]">
        <blockquote
          itemProp="text"
          className="font-[family-name:var(--font-bricolage)] text-[18px] font-bold leading-[1.28] tracking-[-0.4px] text-[var(--text-accent-aa)] md:text-[22px] lg:text-[25px]"
        >
          <div className="[&_a]:text-inherit [&_a]:no-underline [&_p]:m-0 [&_p]:inline [&_p+p]:mt-3">
            <span aria-hidden>“</span>
            {quote}
            <span aria-hidden>”</span>
          </div>
        </blockquote>
        <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="min-w-0 flex-1 font-[family-name:var(--font-jetbrains)] text-[14px] font-normal text-[var(--text-muted)]">
            <span aria-hidden>— </span>
            <span itemProp="creator">{citation}</span>
            {citation_context ? <span>, {citation_context}</span> : null}
          </p>
          <span className="hidden shrink-0 md:inline-flex">{badge}</span>
        </figcaption>
      </div>
    </figure>
  );
};
