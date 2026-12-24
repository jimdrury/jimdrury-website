import type { FC } from "react";

import { buildOrganizationJsonLd, serializeJsonLd } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site-settings";

interface OrganizationJsonLdProps {
  storySlug: string;
}

export const OrganizationJsonLd: FC<OrganizationJsonLdProps> = async ({
  storySlug,
}) => {
  if (storySlug !== "home") {
    return null;
  }

  const settings = await getSiteSettings("published");
  const sameAs = settings.socialLinks
    .filter((link) => link.inFooter)
    .map((link) => link.href);
  const jsonLd = serializeJsonLd(
    buildOrganizationJsonLd(sameAs.length > 0 ? sameAs : undefined),
  );

  return <script type="application/ld+json">{jsonLd}</script>;
};
