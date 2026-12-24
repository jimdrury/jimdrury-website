import "server-only";
import Link from "next/link";
import type { FC } from "react";
import { Button } from "@/components/button";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { getSafeHref } from "@/lib/assert-safe-href";
import { type SbBlokData, storyblokEditable } from "@/storyblok/lib";

type StreamBandBlokData = SbBlokData & {
  eyebrow?: string;
  title?: string;
  cta_label?: string;
  cta_url?: string;
};

type StreamBandBlokProps = {
  blok: StreamBandBlokData;
};

export const StreamBandBlok: FC<StreamBandBlokProps> = ({ blok }) => {
  if (!blok.title) {
    return null;
  }

  const href = getSafeHref(blok.cta_url) ?? "https://x.com/jim_drury";
  const rawLabel = blok.cta_label?.trim() || "View stream kit →";
  const label = href.includes("x.com/jim_drury")
    ? rawLabel.replace(/\bX\b/g, "Twitter")
    : rawLabel;
  const external = href.startsWith("http");

  return (
    <section
      {...storyblokEditable(blok)}
      className="bg-[var(--bg-card)] py-12 duo:py-[26px] lg:bg-[var(--action-primary)] lg:py-14"
    >
      <div
        className={`flex flex-col gap-6 md:flex-row md:items-center md:justify-between ${HERO_CONTENT_INNER_CLASS}`}
      >
        <div className="flex max-w-[820px] flex-col gap-2.5">
          {blok.eyebrow ? (
            <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-bold tracking-[1.2px] text-[var(--text-headline)] lg:text-black">
              {blok.eyebrow}
            </p>
          ) : null}
          <h2 className="font-[family-name:var(--font-bricolage)] text-[28px] font-extrabold leading-[1.12] text-[var(--text-primary)] duo:text-[21px] lg:text-[34px] lg:text-black">
            {blok.title}
          </h2>
        </div>
        <Button
          asChild
          variant="primary"
          className="shrink-0 whitespace-nowrap lg:bg-[var(--bg-void)] lg:text-[var(--text-primary)] lg:hover:bg-[var(--bg-card)]"
        >
          {external ? (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ) : (
            <Link href={href}>{label}</Link>
          )}
        </Button>
      </div>
    </section>
  );
};
