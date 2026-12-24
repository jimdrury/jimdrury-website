import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getSiteSettingsTag } from "@/lib/cache-tags";
import { ARTICLE_END_CTA_MARKDOWN } from "@/lib/site";
import { fetchStoryBySlug } from "@/lib/storyblok-story";

export type SiteNavLink = {
  href: string;
  label: string;
  footerOnly: boolean;
};

export type SiteSocialLink = {
  href: string;
  label: string;
  network: "github" | "linkedin" | "twitter" | "youtube";
  inFooter: boolean;
  onContact: boolean;
};

export type SiteSettings = {
  headerLinks: SiteNavLink[];
  footerLinks: SiteNavLink[];
  socialLinks: SiteSocialLink[];
  articleEndCta: string;
};

export const DEFAULT_HEADER_LINKS: SiteNavLink[] = [
  { href: "/blog", label: "Blog", footerOnly: false },
  { href: "/about", label: "About", footerOnly: false },
  { href: "/projects", label: "Projects", footerOnly: false },
];

export const DEFAULT_FOOTER_LINKS: SiteNavLink[] = [
  { href: "/projects", label: "Projects", footerOnly: true },
  { href: "/contact", label: "Contact", footerOnly: true },
  { href: "/legal/privacy-policy", label: "Privacy Policy", footerOnly: true },
];

export const DEFAULT_SOCIAL_LINKS: SiteSocialLink[] = [
  {
    href: "https://www.linkedin.com/in/jimdrury",
    label: "LinkedIn",
    network: "linkedin",
    inFooter: true,
    onContact: true,
  },
  {
    href: "https://x.com/jim_drury",
    label: "Twitter",
    network: "twitter",
    inFooter: true,
    onContact: true,
  },
  {
    href: "https://github.com/jimdrury",
    label: "GitHub",
    network: "github",
    inFooter: true,
    onContact: true,
  },
  {
    href: "https://www.youtube.com/@jim_drury",
    label: "YouTube",
    network: "youtube",
    inFooter: false,
    onContact: true,
  },
];

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const asNavLinks = (value: unknown, fallback: SiteNavLink[]): SiteNavLink[] => {
  if (!Array.isArray(value) || value.length === 0) {
    return fallback;
  }

  const links = value.flatMap((item) => {
    if (!isRecord(item)) {
      return [];
    }

    const href = typeof item.href === "string" ? item.href.trim() : "";
    const label = typeof item.label === "string" ? item.label.trim() : "";
    if (!href || !label) {
      return [];
    }

    if (label.toLowerCase() === "contact" && href === "/contact") {
      return [{ href, label, footerOnly: true }];
    }

    return [
      {
        href,
        label,
        footerOnly: item.footer_only === true,
      },
    ];
  });

  return links.length > 0 ? links : fallback;
};

const isSocialNetwork = (
  value: unknown,
): value is SiteSocialLink["network"] => {
  return (
    value === "github" ||
    value === "linkedin" ||
    value === "twitter" ||
    value === "youtube"
  );
};

const asSocialLinks = (value: unknown): SiteSocialLink[] => {
  if (!Array.isArray(value) || value.length === 0) {
    return DEFAULT_SOCIAL_LINKS;
  }

  const links = value.flatMap((item) => {
    if (!isRecord(item)) {
      return [];
    }

    const href = typeof item.url === "string" ? item.url.trim() : "";
    const network = item.network;
    if (!href || /mailto:|tel:/i.test(href) || !isSocialNetwork(network)) {
      return [];
    }

    const rawLabel = typeof item.label === "string" ? item.label.trim() : "";
    const label =
      network === "twitter" || href.includes("x.com/jim_drury")
        ? "Twitter"
        : rawLabel;

    if (!label) {
      return [];
    }

    return [
      {
        href,
        label,
        network,
        inFooter: item.in_footer !== false,
        onContact: item.on_contact !== false,
      },
    ];
  });

  return links.length > 0 ? links : DEFAULT_SOCIAL_LINKS;
};

export const getDefaultSiteSettings = (): SiteSettings => {
  return {
    headerLinks: DEFAULT_HEADER_LINKS,
    footerLinks: DEFAULT_FOOTER_LINKS,
    socialLinks: DEFAULT_SOCIAL_LINKS,
    articleEndCta: ARTICLE_END_CTA_MARKDOWN,
  };
};

const readSiteSettings = async (
  version: "draft" | "published",
): Promise<SiteSettings> => {
  const fallback = getDefaultSiteSettings();
  const story = await fetchStoryBySlug({ slug: "site_settings", version });
  if (!story || !isRecord(story.content)) {
    return fallback;
  }

  const articleEndCta =
    typeof story.content.article_end_cta === "string" &&
    story.content.article_end_cta.trim().length > 0
      ? story.content.article_end_cta.trim()
      : fallback.articleEndCta;

  return {
    headerLinks: asNavLinks(
      story.content.header_links,
      fallback.headerLinks,
    ).filter((link) => !link.footerOnly && link.href !== "/contact"),
    footerLinks: asNavLinks(story.content.footer_links, fallback.footerLinks),
    socialLinks: asSocialLinks(story.content.social_links),
    articleEndCta,
  };
};

const getCachedPublishedSiteSettings = async (): Promise<SiteSettings> => {
  "use cache";
  cacheLife("ultraLong");
  cacheTag(getSiteSettingsTag("published"));

  return readSiteSettings("published");
};

export const getSiteSettings = async (
  version: "draft" | "published" = "published",
): Promise<SiteSettings> => {
  try {
    if (version === "draft") {
      return await readSiteSettings("draft");
    }

    return await getCachedPublishedSiteSettings();
  } catch {
    return getDefaultSiteSettings();
  }
};
