import "server-only";
import Link from "next/link";
import type { FC } from "react";

import { Button } from "@/components/button";
import {
  HERO_PORTRAIT_FRAME,
  Hero,
  type HeroDensity,
  type HeroProofItem,
} from "@/components/hero";
import { getSafeHref } from "@/lib/assert-safe-href";
import {
  sanitizeStoryblokFocusValue,
  storyblokFocusToObjectPositionPercent,
} from "@/storyblok/asset-focus";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import { parseStoryblokImageDimensions } from "@/storyblok/image-dimensions";
import {
  isStoryblokImageServiceUrl,
  transformStoryblokImage,
} from "@/storyblok/image-transform";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";
import type { StoryblokAsset } from "@/storyblok/types";

const HERO_PORTRAIT_QUALITY = 75;

const isHeroDensity = (value: unknown): value is HeroDensity =>
  value === "default" || value === "compact";

type ProofItemBlokData = SbBlokData & {
  label?: string;
  value?: string;
};

type HeroBlokData = SbBlokData & {
  eyebrow?: string;
  badge?: SbBlokData[];
  title?: SbBlokData[];
  blurb?: SbBlokData[];
  portrait?: StoryblokAsset;
  density?: string;
  primary_label?: string;
  primary_url?: string;
  secondary_label?: string;
  secondary_url?: string;
  proof_items?: ProofItemBlokData[];
};

type HeroBlokProps = StoryRenderProps & {
  blok: HeroBlokData;
};

export const HeroBlok: FC<HeroBlokProps> = ({ blok, pathname, story }) => {
  const hasTitle = Array.isArray(blok.title) && blok.title.length > 0;
  const hasBlurb = Array.isArray(blok.blurb) && blok.blurb.length > 0;
  if (!hasTitle || !hasBlurb) {
    return null;
  }

  const density = isHeroDensity(blok.density) ? blok.density : "default";
  const isCompact = density === "compact";
  const portraitFrame = isCompact
    ? HERO_PORTRAIT_FRAME.compact
    : HERO_PORTRAIT_FRAME.default;
  const portraitWidth = portraitFrame.width;
  const portraitHeight = portraitFrame.height;

  const rawSrc = blok.portrait?.filename;

  let portraitSrc: string | undefined;
  let portraitAlt: string | undefined;
  let width: number | undefined;
  let height: number | undefined;
  let portraitObjectPosition: string | undefined;

  if (rawSrc) {
    const imageDimensions = parseStoryblokImageDimensions(rawSrc);
    const sanitizedFocus = sanitizeStoryblokFocusValue(blok.portrait?.focus);
    const focalAppliedByCdn = Boolean(
      sanitizedFocus && isStoryblokImageServiceUrl(rawSrc),
    );

    portraitSrc = transformStoryblokImage(rawSrc, {
      width: portraitWidth,
      height: portraitHeight,
      quality: HERO_PORTRAIT_QUALITY,
      focus: sanitizedFocus,
    });

    portraitObjectPosition =
      sanitizedFocus && imageDimensions && !focalAppliedByCdn
        ? storyblokFocusToObjectPositionPercent(sanitizedFocus, imageDimensions)
        : undefined;

    portraitAlt = blok.portrait?.alt || blok.portrait?.meta_data?.alt || "";
    width = portraitWidth;
    height = portraitHeight;
  }

  const badge = blok.badge?.map((nestedBlok) => (
    <BlokRenderer
      blok={nestedBlok}
      key={nestedBlok._uid}
      pathname={pathname}
      story={story}
    />
  ));

  const title = blok.title?.map((nestedBlok) => (
    <BlokRenderer
      blok={nestedBlok}
      key={nestedBlok._uid}
      pathname={pathname}
      story={story}
    />
  ));

  const blurb = blok.blurb?.map((nestedBlok) => (
    <BlokRenderer
      blok={nestedBlok}
      key={nestedBlok._uid}
      pathname={pathname}
      story={story}
    />
  ));

  const primaryHref = getSafeHref(blok.primary_url);
  const secondaryHref = getSafeHref(blok.secondary_url);
  const actions =
    (blok.primary_label && primaryHref) ||
    (blok.secondary_label && secondaryHref) ? (
      <>
        {blok.primary_label && primaryHref ? (
          <Button asChild>
            <Link href={primaryHref}>{blok.primary_label}</Link>
          </Button>
        ) : null}
        {blok.secondary_label && secondaryHref ? (
          <Link
            href={secondaryHref}
            className="font-[family-name:var(--font-instrument)] text-[16px] font-semibold text-[var(--text-primary)] hover:text-[var(--text-accent-aa)] focus-visible:focus-ring-sm"
          >
            {blok.secondary_label}
          </Link>
        ) : null}
      </>
    ) : null;

  const proofItems: HeroProofItem[] = (blok.proof_items ?? []).flatMap(
    (item) => {
      if (!item.label || !item.value) {
        return [];
      }
      return [{ label: item.label, value: item.value }];
    },
  );

  return (
    <Hero
      {...storyblokEditable(blok)}
      eyebrow={blok.eyebrow}
      badge={badge}
      title={title}
      blurb={blurb}
      portraitSrc={portraitSrc}
      portraitAlt={portraitAlt}
      portraitWidth={width}
      portraitHeight={height}
      portraitObjectPosition={portraitObjectPosition}
      density={density}
      actions={actions}
      proofItems={proofItems}
    />
  );
};
