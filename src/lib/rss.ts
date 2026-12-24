import {
  getArticleCanonicalUrl,
  getArticleExcerpt,
  SITE_NAME,
  SITE_ORIGIN,
} from "@/lib/seo";
import type { BlogStory } from "@/storyblok/blog-listings-utils";

export const RSS_PATH = "/blog/rss.xml";
export const RSS_CONTENT_TYPE = "application/rss+xml; charset=utf-8";

const escapeXml = (value: string): string => {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
};

const toRfc822 = (value: string | null | undefined): string | undefined => {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) {
    return undefined;
  }

  return date.toUTCString();
};

export const getStoryPublicationDate = (
  story: BlogStory,
): string | undefined => {
  return story.first_published_at ?? story.content.published_at ?? undefined;
};

export const buildRssFeed = (stories: readonly BlogStory[]): string => {
  const items = stories.flatMap((story) => {
    const url = getArticleCanonicalUrl(story);
    if (!url) {
      return [];
    }

    const published = toRfc822(getStoryPublicationDate(story));
    const description = getArticleExcerpt(story) ?? story.name;

    return [
      [
        "    <item>",
        `      <title>${escapeXml(story.name)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid>${escapeXml(url)}</guid>`,
        published ? `      <pubDate>${published}</pubDate>` : null,
        `      <description>${escapeXml(description)}</description>`,
        "    </item>",
      ]
        .filter((line) => line !== null)
        .join("\n"),
    ];
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    `    <title>${escapeXml(SITE_NAME)}</title>`,
    `    <link>${escapeXml(`${SITE_ORIGIN}/blog`)}</link>`,
    "    <description>Stories, insights, and experiments on Next.js, TypeScript, and AI coding agents from Jim Drury.</description>",
    `    <language>en-GB</language>`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
};
