import "server-only";

import { draftMode } from "next/headers";
import { MARKDOWN_CONTENT_TYPE } from "@/lib/accept-markdown";
import {
  buildStoryMarkdownFrontMatter,
  renderArticleMarkdown,
  renderPageMarkdown,
} from "@/lib/article-markdown";
import { isUnreleasedPublishedArticle } from "@/lib/article-release";
import { getBlogIndexArchive } from "@/lib/blog";
import { MARKDOWN_NOT_FOUND_BODY } from "@/lib/markdown-not-found";
import { getArticlesWithPath } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site-settings";
import {
  renderBlogIndexMarkdown,
  renderContactMarkdown,
  renderPostListMarkdown,
  renderProjectsMarkdown,
} from "@/lib/static-page-markdown";
import { fetchStoryBySlug } from "@/lib/storyblok-story";
import type { BlogStory } from "@/storyblok/blog-listings-utils";
import type { StoryData } from "@/storyblok/lib";

const markdownHeaders = (isDraft: boolean): HeadersInit => {
  return {
    "content-type": MARKDOWN_CONTENT_TYPE,
    "cache-control": isDraft
      ? "private, no-store, max-age=0"
      : "public, s-maxage=300, stale-while-revalidate=600",
    vary: "Accept, Accept-Encoding",
  };
};

const markdownResponse = (
  body: string,
  isDraft: boolean,
  status = 200,
): Response => {
  return new Response(body, {
    status,
    headers: markdownHeaders(isDraft),
  });
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const collectRecentPostTitles = (
  value: unknown,
  titles: Set<string> = new Set(),
): Set<string> => {
  if (Array.isArray(value)) {
    for (const item of value) {
      collectRecentPostTitles(item, titles);
    }
    return titles;
  }

  if (!isRecord(value)) {
    return titles;
  }

  if (value.component === "recent_posts") {
    const title =
      typeof value.title === "string" && value.title.trim().length > 0
        ? value.title.trim()
        : "Recent posts";
    titles.add(title);
  }

  for (const nested of Object.values(value)) {
    collectRecentPostTitles(nested, titles);
  }

  return titles;
};

const escapeRegExp = (value: string): string => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const stripRecentPostSections = (
  markdown: string,
  titles: Iterable<string>,
): string => {
  let next = markdown;
  for (const title of titles) {
    next = next.replace(
      new RegExp(`\\n## ${escapeRegExp(title)}\\n[\\s\\S]*?(?=\\n## |\\n# |$)`),
      "\n",
    );
  }

  return next;
};

const storyHasComponent = (story: StoryData, component: string): boolean => {
  const visit = (value: unknown): boolean => {
    if (Array.isArray(value)) {
      return value.some(visit);
    }

    if (typeof value !== "object" || value === null) {
      return false;
    }

    const record = value as Record<string, unknown>;
    if (record.component === component) {
      return true;
    }

    return Object.values(record).some(visit);
  };

  return visit(story.content);
};

const withFrontMatter = (
  story: StoryData | null,
  body: string,
  fallback: { title: string; description?: string; url: string },
): string => {
  const title = story?.name?.trim() || fallback.title;
  const content =
    story && typeof story.content === "object" && story.content !== null
      ? (story.content as Record<string, unknown>)
      : {};
  const description =
    (typeof content.meta_description === "string" &&
      content.meta_description.trim()) ||
    fallback.description;
  const updatedAt =
    story?.published_at ?? story?.first_published_at ?? undefined;

  return `${buildStoryMarkdownFrontMatter({
    title,
    description: description || undefined,
    url: fallback.url,
    updatedAt: updatedAt ?? undefined,
  })}\n\n${body.trim()}\n`;
};

export const renderMarkdownNotFound = (): Response => {
  return new Response(MARKDOWN_NOT_FOUND_BODY, {
    status: 404,
    headers: {
      "content-type": MARKDOWN_CONTENT_TYPE,
      "cache-control": "public, max-age=0, must-revalidate",
      "x-robots-tag": "noindex",
      vary: "Accept, Accept-Encoding",
    },
  });
};

export const renderStoryMarkdownResponse = async (
  slug: string,
): Promise<Response> => {
  const { isEnabled } = await draftMode();
  const version = isEnabled ? "draft" : "published";
  const normalized = slug.replace(/^\/+|\/+$/g, "") || "home";

  if (normalized === "not-found" || normalized === "site_settings") {
    return renderMarkdownNotFound();
  }

  if (normalized === "blog") {
    const { stories } = await getBlogIndexArchive({ page: 1, version });
    const posts = getArticlesWithPath(stories).map(({ story, path }) => ({
      title: story.name,
      path,
    }));
    return markdownResponse(
      withFrontMatter(null, renderBlogIndexMarkdown(posts), {
        title: "Blog",
        description:
          "Stories, insights, and experiments on Next.js, TypeScript, and AI coding agents from Jim Drury.",
        url: "https://www.jimdrury.co.uk/blog",
      }),
      isEnabled,
    );
  }

  const story = await fetchStoryBySlug({ slug: normalized, version });

  if (normalized === "contact") {
    const body =
      story && storyHasComponent(story, "social_links")
        ? (await renderPageMarkdown(story)).replace(/^---[\s\S]*?---\n\n/, "")
        : renderContactMarkdown();
    return markdownResponse(
      story && storyHasComponent(story, "social_links")
        ? await renderPageMarkdown(story)
        : withFrontMatter(story, body, {
            title: "Contact",
            description:
              "Get in touch with Jim Drury about speaking, workshops, collaboration, Storyblok, Next.js and agentic engineering, via GitHub, LinkedIn, Twitter or YouTube.",
            url: "https://www.jimdrury.co.uk/contact",
          }),
      isEnabled,
    );
  }

  if (normalized === "projects") {
    const useStory = Boolean(
      story && storyHasComponent(story, "projects_list"),
    );
    const body = useStory
      ? await renderPageMarkdown(story as StoryData)
      : withFrontMatter(story, renderProjectsMarkdown(), {
          title: "Projects",
          description:
            "Terraform-style TypeScript DSL for managing Storyblok components as code, plus other public Storyblok repositories.",
          url: "https://www.jimdrury.co.uk/projects",
        });
    return markdownResponse(body, isEnabled);
  }

  if (!story) {
    return renderMarkdownNotFound();
  }

  if (!isEnabled && (await isUnreleasedPublishedArticle(story))) {
    return renderMarkdownNotFound();
  }

  const component =
    isRecord(story.content) && typeof story.content.component === "string"
      ? story.content.component
      : undefined;
  if (component === "article") {
    return markdownResponse(
      await renderArticleMarkdownResponse(story as BlogStory),
      isEnabled,
    );
  }

  if (normalized === "home") {
    const pageMarkdown = await renderPageMarkdown(story);
    const { stories } = await getBlogIndexArchive({ page: 1, version });
    const posts = getArticlesWithPath(stories)
      .slice(0, 8)
      .map(({ story: article, path }) => ({
        title: article.name,
        path,
      }));
    const recentTitles = collectRecentPostTitles(story.content);
    if (recentTitles.size === 0) {
      recentTitles.add("Recent posts");
    }
    const withoutRecent = stripRecentPostSections(pageMarkdown, recentTitles);
    const projects = renderProjectsMarkdown().replace(
      /^# Projects\n+/,
      "## Projects\n\n",
    );
    const markdown = `${withoutRecent.trim()}\n\n${renderPostListMarkdown("Recent posts", posts)}\n${projects}`;
    return markdownResponse(markdown, isEnabled);
  }

  return markdownResponse(await renderPageMarkdown(story), isEnabled);
};

export const renderArticleMarkdownResponse = async (
  story: Parameters<typeof renderArticleMarkdown>[0],
): Promise<string> => {
  const settings = await getSiteSettings("published");
  return renderArticleMarkdown(story, settings.articleEndCta);
};
