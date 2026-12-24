import "server-only";
import type { FC } from "react";
import { FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";
import { Typography } from "@/components/typography";
import { getSafeHref } from "@/lib/assert-safe-href";
import type { IconReference } from "@/lib/icon-ref";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type SocialNetwork = "github" | "linkedin" | "twitter" | "youtube";

type SocialLinkBlokData = SbBlokData & {
  label?: string;
  url?: string;
  network?: SocialNetwork;
};

type SocialLinkBlokProps = StoryRenderProps & {
  blok: SocialLinkBlokData;
};

const ICONS: Record<SocialNetwork, IconReference> = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  twitter: SiX,
  youtube: FaYoutube,
};

export const SocialLinkBlok: FC<SocialLinkBlokProps> = ({ blok }) => {
  const href = getSafeHref(blok.url);
  const network = blok.network;
  if (!href || !network || !(network in ICONS)) {
    return null;
  }

  if (/mailto:|tel:/i.test(href)) {
    return null;
  }

  const Icon = ICONS[network];
  const label =
    network === "twitter" ? "Twitter" : blok.label?.trim() || network;

  return (
    <li {...storyblokEditable(blok)}>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center gap-3 text-[var(--text-primary)] hover:text-[var(--text-accent-aa)] focus-visible:focus-ring-sm"
      >
        <Icon className="size-5" aria-hidden />
        <Typography asChild size="lg">
          <span>{label}</span>
        </Typography>
      </a>
    </li>
  );
};
