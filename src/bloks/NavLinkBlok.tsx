import "server-only";
import Link from "next/link";
import type { FC } from "react";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type NavLinkBlokData = SbBlokData & {
  label?: string;
  href?: string;
};

type NavLinkBlokProps = StoryRenderProps & {
  blok: NavLinkBlokData;
};

export const NavLinkBlok: FC<NavLinkBlokProps> = ({ blok }) => {
  const label = blok.label?.trim();
  const href = blok.href?.trim();
  if (!label || !href) {
    return null;
  }

  return (
    <Link href={href} {...storyblokEditable(blok)}>
      {label}
    </Link>
  );
};
