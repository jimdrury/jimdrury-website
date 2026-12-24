import "server-only";

import {
  formatStoryDate,
  getDefaultStoryCategory,
  getStoryDateTime,
} from "@/lib/blog";
import {
  getArticleCanonicalUrl,
  getArticleExcerpt,
  getArticlePath,
} from "@/lib/seo";
import {
  ARTICLE_END_CTA_MARKDOWN,
  CONTACT_PAGE_DESCRIPTION,
  PRIVACY_POLICY_DESCRIPTION,
  PROJECTS_PAGE_DESCRIPTION,
} from "@/lib/site";
import type { BlogStory } from "@/storyblok/blog-listings-utils";
import type { SbBlokData } from "@/storyblok/lib";
import { renderBlokMarkdown } from "@/storyblok/markdown-renderer";

const isObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const isBlok = (value: unknown): value is SbBlokData => {
  return isObject(value) && typeof value.component === "string";
};

const getString = (value: unknown): string | undefined => {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

const yamlScalar = (value: string | undefined): string | undefined => {
  if (!value) {
    return undefined;
  }

  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
};

const cleanLines = (value: string): string => {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

const addYamlField = (
  lines: string[],
  key: string,
  value: string | undefined,
): void => {
  const serialized = yamlScalar(value);
  if (!serialized) {
    return;
  }

  lines.push(`${key}: ${serialized}`);
};

const PAGE_MARKDOWN_DESCRIPTIONS: Record<string, string> = {
  home: "Jim Drury is Head of Platform Innovation at Virgin Media O2. He writes about Next.js, TypeScript, and agentic engineering with people still in the loop.",
  about:
    "About Jim Drury, Head of Platform Innovation at Virgin Media O2, including talks, awards, and the work behind composable platforms and AI agents.",
  blog: "Stories, insights, and experiments on Next.js, TypeScript, and AI coding agents from Jim Drury.",
  projects: PROJECTS_PAGE_DESCRIPTION,
  contact: CONTACT_PAGE_DESCRIPTION,
  "legal/privacy-policy": PRIVACY_POLICY_DESCRIPTION,
};

const getStoryDescription = (
  story: {
    content?: unknown;
    name?: string | null;
    full_slug?: string;
  },
  slug?: string,
): string | undefined => {
  if (isObject(story.content)) {
    const fromStory =
      getString(story.content.meta_description) ??
      getString(story.content.excerpt);
    if (fromStory) {
      return fromStory;
    }
  }

  const key = (slug ?? story.full_slug ?? "")
    .replace(/^\/+|\/+$/g, "")
    .replace(/^home$/, "home");
  const normalized = !key || key === "home" ? "home" : key;
  return PAGE_MARKDOWN_DESCRIPTIONS[normalized];
};

const getStoryUrl = (path: string): string => {
  return path === "/"
    ? "https://www.jimdrury.co.uk/"
    : `https://www.jimdrury.co.uk${path}`;
};

export const buildStoryMarkdownFrontMatter = ({
  title,
  description,
  url,
  updatedAt,
  extraLines = [],
}: {
  title?: string;
  description?: string;
  url?: string;
  updatedAt?: string;
  extraLines?: string[];
}): string => {
  const lines = ["---"];
  addYamlField(lines, "title", title);
  addYamlField(lines, "description", description);
  addYamlField(lines, "url", url);
  addYamlField(lines, "updated_at", updatedAt);
  lines.push(...extraLines);
  lines.push("---");
  return lines.join("\n");
};

const buildArticleFrontMatter = (story: BlogStory): string => {
  const extraLines: string[] = [];
  const addExtra = (key: string, value: string | undefined) => {
    const serialized = yamlScalar(value);
    if (serialized) {
      extraLines.push(`${key}: ${serialized}`);
    }
  };

  addExtra("slug", story.slug);
  addExtra("path", getArticlePath(story) ?? undefined);
  addExtra("canonical_url", getArticleCanonicalUrl(story) ?? undefined);
  addExtra("published_at", getStoryDateTime(story));
  addExtra("published_label", formatStoryDate(story));
  addExtra("category", getDefaultStoryCategory(story) ?? undefined);
  addExtra("excerpt", getArticleExcerpt(story));

  if (Array.isArray(story.tag_list) && story.tag_list.length > 0) {
    extraLines.push("tags:");
    for (const tag of story.tag_list
      .map((value) => value.trim())
      .filter(Boolean)) {
      extraLines.push(`  - ${yamlScalar(tag)}`);
    }
  }

  return buildStoryMarkdownFrontMatter({
    title: story.name,
    description: getStoryDescription(story) ?? getArticleExcerpt(story),
    url: getArticleCanonicalUrl(story) ?? undefined,
    updatedAt: story.published_at ?? story.first_published_at ?? undefined,
    extraLines,
  });
};

const renderStoryBody = async (story: {
  name?: string | null;
  content?: unknown;
  full_slug?: string;
}): Promise<string> => {
  const content = isObject(story.content) ? story.content : {};
  if (!isBlok(content)) {
    return "";
  }

  return renderBlokMarkdown({
    blok: content,
    pathname: story.full_slug ? `/${story.full_slug.replace(/\/$/, "")}` : "/",
    story,
  });
};

export const renderArticleMarkdown = async (
  story: BlogStory,
  ctaMarkdown = ARTICLE_END_CTA_MARKDOWN,
): Promise<string> => {
  const body = await renderStoryBody(story);
  const frontMatter = buildArticleFrontMatter(story);
  const fallbackHeading = `# ${story.name}`;
  const content = body.length > 0 ? body : fallbackHeading;

  return `${frontMatter}\n\n${content}\n\n${ctaMarkdown}\n`;
};

export const renderPageMarkdown = async (story: {
  name?: string | null;
  content?: unknown;
  full_slug?: string;
  published_at?: string | null;
  first_published_at?: string | null;
}): Promise<string> => {
  const title = getString(story.name) ?? "Page";
  const body = await renderStoryBody(story);
  const heading = `# ${title}`;
  const markdown = body.length > 0 ? `${heading}\n\n${body}` : heading;
  const slug =
    !story.full_slug ||
    story.full_slug === "home" ||
    story.full_slug === "home/"
      ? "home"
      : story.full_slug.replace(/\/$/, "");
  const path = slug === "home" ? "/" : `/${slug}`;

  return `${buildStoryMarkdownFrontMatter({
    title,
    description: getStoryDescription(story, slug),
    url: getStoryUrl(path),
    updatedAt: story.published_at ?? story.first_published_at ?? undefined,
  })}\n\n${cleanLines(markdown)}\n`;
};
