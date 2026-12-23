import Link from "next/link";
import type { FC, ReactNode } from "react";
import { AuroraBackground } from "@/components/aurora-background";
import { Button } from "@/components/button";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export interface HeroQuoteProps
  extends ComponentPropsWithoutChildren<"figure"> {
  quote: ReactNode;
  citation: string;
  citation_context?: string;
  href?: string;
}

export const HeroQuote: FC<HeroQuoteProps> = ({
  quote,
  citation,
  citation_context,
  href,
  className,
  ...props
}) => {
  return (
    <figure
      className={cn(
        "relative overflow-hidden bg-[var(--action-primary-active)] py-16 text-black duo:py-[38px] lg:py-[88px]",
        className,
      )}
      itemScope
      itemType="https://schema.org/Quotation"
      {...props}
    >
      <AuroraBackground variant="orange" />
      <div
        className={cn(
          "relative z-10 flex flex-col gap-7",
          HERO_CONTENT_INNER_CLASS,
        )}
      >
        <blockquote
          itemProp="text"
          className="max-w-[1200px] text-pretty font-[family-name:var(--font-bricolage)] text-[28px] font-bold leading-[1.16] tracking-[-1.2px] text-black duo:text-[28px] lg:text-[44px]"
        >
          <div className="richtext-external-link-indicator [&_a]:underline [&_p]:m-0 [&_p+p]:mt-3">
            {quote}
          </div>
        </blockquote>
        <figcaption className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="font-[family-name:var(--font-instrument)] text-[16px] font-medium text-black">
            <span itemProp="creator">{citation}</span>
            {citation_context ? <span>, {citation_context}</span> : null}
          </p>
          {href ? (
            <Button asChild variant="dark">
              <Link href={href}>Read the full post →</Link>
            </Button>
          ) : null}
        </figcaption>
      </div>
    </figure>
  );
};
