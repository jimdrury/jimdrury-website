import "server-only";

import { getBlogIndexArchive } from "@/lib/blog";
import { getArticlesWithPath } from "@/lib/seo";
import { renderPostListMarkdown } from "@/lib/static-page-markdown";
import {
  createBlokMarkdownRenderer,
  createRichTextToMarkdown,
} from "@/storyblok/lib";
import type { BlokMarkdownMap } from "@/storyblok/lib/create-markdown-renderer";
import {
  cleanMarkdown,
  escapeInlineText,
  getSafeHref,
  getString,
  isObject,
  joinMarkdownBlocks,
  normalizeEscapedNewlines,
  prefixMarkdownLines,
  renderSafeMarkdownLink,
  type StoryblokBlok,
} from "@/storyblok/lib/markdown-utils";
import type { SbBlokData } from "@/storyblok/lib/types";

const richTextToMarkdown = createRichTextToMarkdown();

const asBlok = (blok: SbBlokData): StoryblokBlok => blok;

const renderTypography = (blok: StoryblokBlok): string => {
  const content = getString(blok.content);
  if (!content) {
    return "";
  }

  const normalizedContent = normalizeEscapedNewlines(content);
  const tag = getString(blok.as) ?? "p";
  if (tag === "p") {
    return normalizedContent;
  }

  const depth = tag.startsWith("h")
    ? Number.parseInt(tag.slice(1), 10)
    : Number.NaN;
  if (!Number.isFinite(depth)) {
    return normalizedContent;
  }

  const headingDepth = Math.min(6, Math.max(1, depth));
  return `${"#".repeat(headingDepth)} ${normalizedContent}`;
};

const renderPrompt = (blok: StoryblokBlok): string => {
  const title = getString(blok.title);
  const content = richTextToMarkdown(blok.content);
  if (!content) {
    return title ? `> **${title}**` : "";
  }

  const body = prefixMarkdownLines(content, "> ");
  return title ? `> **${title}**\n>\n${body}` : body;
};

const renderSnippet = (blok: StoryblokBlok): string => {
  const contents = isObject(blok.contents)
    ? (blok.contents as Record<string, unknown>)
    : undefined;
  const code = getString(contents?.code);
  if (!code) {
    return "";
  }

  const normalizedCode = normalizeEscapedNewlines(code);
  const language = getString(contents?.language) ?? "";
  const title = getString(contents?.title);
  const fence = `\`\`\`${language}`;
  const block = `${fence}\n${normalizedCode}\n\`\`\``;

  return title ? `_${title}_\n\n${block}` : block;
};

const renderImage = (blok: StoryblokBlok): string => {
  const image = isObject(blok.image)
    ? (blok.image as Record<string, unknown>)
    : undefined;
  const src = getString(image?.filename);
  if (!src) {
    return "";
  }

  const alt = getString(image?.alt) ?? getString(image?.title) ?? "Image";
  const caption = getString(image?.title) ?? getString(image?.copyright);

  return caption
    ? `![${escapeInlineText(alt)}](${src})\n\n_${caption}_`
    : `![${escapeInlineText(alt)}](${src})`;
};

const renderMermaid = (blok: StoryblokBlok): string => {
  const source = getString(blok.source);
  if (!source) {
    return "";
  }

  const title = getString(blok.title);
  const caption = getString(blok.caption);
  const block = `\`\`\`mermaid\n${source}\n\`\`\``;
  const withTitle = title ? `_${title}_\n\n${block}` : block;

  return caption ? `${withTitle}\n\n_${caption}_` : withTitle;
};

const renderCitedQuote = (blok: StoryblokBlok): string => {
  const quote = richTextToMarkdown(blok.quote);
  const citation = getString(blok.citation);
  const citationContext = getString(blok.citation_context);
  const href = getSafeHref(getString(blok.href));
  if (!quote && !citation) {
    return "";
  }

  const quoteBody = quote ? prefixMarkdownLines(quote, "> ") : "";
  const details = [citation, citationContext].filter(Boolean).join(", ");
  const cited = href && details ? `[${details}](${href})` : details;
  if (!cited) {
    return quoteBody;
  }

  return `${quoteBody}\n>\n> — ${cited}`;
};

const renderStringList = (
  heading: string,
  value: unknown,
): string | undefined => {
  const text = getString(value);
  if (!text) {
    return undefined;
  }

  const items = text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  if (items.length === 0) {
    return undefined;
  }

  return [`## ${heading}`, ...items.map((item) => `- ${item}`)].join("\n");
};

const renderSummaryTrio = (blok: StoryblokBlok): string => {
  return joinMarkdownBlocks([
    getString(blok.title) ? `## ${getString(blok.title)}` : undefined,
    renderStringList("Recognition", blok.recognition),
    renderStringList("Speaking", blok.speaking),
    renderStringList("Career", blok.career),
  ]);
};

const renderAward = (blok: StoryblokBlok): string => {
  const title = getString(blok.title);
  if (!title) {
    return "";
  }

  const year = getString(blok.year);
  const company = getString(blok.company);
  const description = richTextToMarkdown(blok.description);
  const heading = [year, title, company].filter(Boolean).join(" · ");
  return description ? `### ${heading}\n\n${description}` : `### ${heading}`;
};

const renderPublicEvent = (blok: StoryblokBlok): string => {
  const title = getString(blok.title);
  const description = getString(blok.description);
  if (!title || !description) {
    return "";
  }

  const date = getString(blok.event_date);
  const organizer = getString(blok.organizer);
  const meta = [date, organizer].filter(Boolean).join(" · ");
  return meta
    ? `- **${title}** (${meta}): ${description}`
    : `- **${title}**: ${description}`;
};

const renderCareerHistoryItem = (blok: StoryblokBlok): string => {
  const role = getString(blok.role);
  const company = getString(blok.company);
  if (!role || !company) {
    return "";
  }

  const from = getString(blok.from);
  const to = getString(blok.to);
  const dates = [from, to].filter(Boolean).join(" – ");
  const description = richTextToMarkdown(blok.description);
  const heading = dates
    ? `### ${role} · ${company} (${dates})`
    : `### ${role} · ${company}`;

  return description ? `${heading}\n\n${description}` : heading;
};

const renderStatItem = (blok: StoryblokBlok): string => {
  const value = getString(blok.value);
  const label = getString(blok.label);
  if (!value || !label) {
    return "";
  }

  return `- **${value}** ${label}`;
};

const renderStreamBand = (blok: StoryblokBlok): string => {
  const title = getString(blok.title);
  if (!title) {
    return "";
  }

  const eyebrow = getString(blok.eyebrow);
  const rawCtaLabel = getString(blok.cta_label);
  const ctaUrl = getSafeHref(blok.cta_url);
  const ctaLabel =
    rawCtaLabel && ctaUrl?.includes("x.com/jim_drury")
      ? rawCtaLabel.replace(/\bX\b/g, "Twitter")
      : rawCtaLabel;
  return joinMarkdownBlocks([
    eyebrow,
    `## ${title}`,
    ctaLabel && ctaUrl ? `[${ctaLabel}](${ctaUrl})` : ctaLabel,
  ]);
};

const renderProjectItem = (blok: StoryblokBlok): string => {
  const name = getString(blok.name);
  if (!name) {
    return "";
  }

  const featured = blok.featured === true;
  const heading = featured ? `## ${name}` : `### ${name}`;
  const summary = getString(blok.summary);
  const details = getString(blok.details);
  const links = [
    getString(blok.github_url)
      ? featured
        ? `- GitHub: ${getString(blok.github_url)}`
        : renderSafeMarkdownLink(name, blok.github_url)
      : undefined,
    getString(blok.npm_url) ? `- npm: ${getString(blok.npm_url)}` : undefined,
    getString(blok.docs_url)
      ? `- Docs: ${getString(blok.docs_url)}`
      : undefined,
  ].filter((part): part is string => Boolean(part));

  if (!featured && getString(blok.github_url)) {
    const github = getString(blok.github_url);
    const summaryText = summary ?? details ?? "";
    return summaryText
      ? `- [${name}](${github}): ${summaryText}`
      : `- [${name}](${github})`;
  }

  return joinMarkdownBlocks([
    heading,
    summary,
    details,
    links.length > 0 ? links.join("\n") : undefined,
  ]);
};

const renderSocialLink = (blok: StoryblokBlok): string => {
  const label = getString(blok.label);
  const url = getSafeHref(getString(blok.url));
  if (!label || !url) {
    return "";
  }

  if (/mailto:|tel:/i.test(url) || /@/.test(label)) {
    return "";
  }

  const safeLabel =
    url.includes("x.com/jim_drury") || blok.network === "twitter"
      ? "Twitter"
      : label.replace(/\bX\b/g, "Twitter");

  return `- [${safeLabel}](${url})`;
};

const loadArchivePosts = async (
  count?: number,
): Promise<Array<{ title: string; path: string }>> => {
  const { stories } = await getBlogIndexArchive({
    page: 1,
    version: "published",
  });
  const posts = getArticlesWithPath(stories).map(({ story, path }) => ({
    title: story.name,
    path,
  }));

  return typeof count === "number" ? posts.slice(0, count) : posts;
};

export const blokMarkdown: BlokMarkdownMap = {
  article: async ({ blok, renderChildren }) => {
    return joinMarkdownBlocks([
      await renderChildren(blok.pre_content),
      await renderChildren(blok.body),
      await renderChildren(blok.post_content),
    ]);
  },
  accolades: async ({ blok, renderChildren }) => {
    const title = getString(blok.title) ?? "Accolades";
    const awards = await renderChildren(blok.awards);
    if (!awards) {
      return "";
    }

    return cleanMarkdown(`## ${title}\n\n${awards}`);
  },
  award: ({ blok }) => renderAward(asBlok(blok)),
  badge: ({ blok }) => getString(blok.label) ?? "",
  blog_grid: async ({ blok }) => {
    const limit =
      typeof blok.limit === "number"
        ? blok.limit
        : typeof blok.per_page === "number"
          ? blok.per_page
          : undefined;
    const posts = await loadArchivePosts(limit);
    return renderPostListMarkdown("Posts", posts).trim();
  },
  box: async ({ blok, renderChildren }) => renderChildren(blok.body),
  career_history_item: ({ blok }) => renderCareerHistoryItem(asBlok(blok)),
  carousel: async ({ blok, renderChildren }) => {
    return joinMarkdownBlocks([
      getString(blok.title) ? `## ${getString(blok.title)}` : undefined,
      await renderChildren(blok.images),
    ]);
  },
  cited_quote: ({ blok }) => renderCitedQuote(asBlok(blok)),
  content_band: async ({ blok, renderChildren }) => {
    return joinMarkdownBlocks([
      await renderChildren(blok.heading),
      await renderChildren(blok.aside),
      await renderChildren(blok.body),
    ]);
  },
  divider: () => "---",
  grid: async ({ blok, renderChildren }) => {
    return renderChildren(blok.items ?? blok.columns ?? blok.body);
  },
  grid_item: async ({ blok, renderChildren }) => renderChildren(blok.body),
  hero: async ({ blok, renderChildren }) => {
    const primary =
      getString(blok.primary_label) && getSafeHref(blok.primary_url)
        ? `[${getString(blok.primary_label)}](${getSafeHref(blok.primary_url)})`
        : getString(blok.primary_label);
    const secondary =
      getString(blok.secondary_label) && getSafeHref(blok.secondary_url)
        ? `[${getString(blok.secondary_label)}](${getSafeHref(blok.secondary_url)})`
        : getString(blok.secondary_label);

    return joinMarkdownBlocks([
      getString(blok.eyebrow),
      await renderChildren(blok.badge),
      await renderChildren(blok.title),
      await renderChildren(blok.blurb),
      primary,
      secondary,
      await renderChildren(blok.proof_items),
    ]);
  },
  image: ({ blok }) => renderImage(asBlok(blok)),
  media_video_link: ({ blok }) => {
    const title = getString(blok.title);
    const url = getSafeHref(getString(blok.youtube_url));
    if (!title || !url) {
      return "";
    }

    return joinMarkdownBlocks([
      `[${title}](${url})`,
      getString(blok.description),
    ]);
  },
  mermaid: ({ blok }) => renderMermaid(asBlok(blok)),
  nav_link: ({ blok }) => {
    const label = getString(blok.label);
    const href = getString(blok.href);
    if (!label || !href) {
      return "";
    }

    return `- ${renderSafeMarkdownLink(label, href)}`;
  },
  page: async ({ blok, renderChildren }) => renderChildren(blok.body),
  page_header: async ({ blok, renderChildren }) => {
    const subtitle = richTextToMarkdown(blok.subtitle);
    return joinMarkdownBlocks([
      getString(blok.eyebrow),
      await renderChildren(blok.badge),
      getString(blok.title) ? `# ${getString(blok.title)}` : undefined,
      subtitle,
    ]);
  },
  project_item: ({ blok }) => renderProjectItem(asBlok(blok)),
  projects_list: async ({ blok, renderChildren }) => {
    return joinMarkdownBlocks([
      getString(blok.heading) ? `## ${getString(blok.heading)}` : undefined,
      await renderChildren(blok.items),
    ]);
  },
  recent_posts: async ({ blok }) => {
    const count =
      typeof blok.count === "number"
        ? blok.count
        : typeof blok.count === "string"
          ? Number.parseInt(blok.count, 10)
          : 8;
    const posts = await loadArchivePosts(
      Number.isFinite(count) && count > 0 ? count : 8,
    );
    return renderPostListMarkdown(
      getString(blok.title) ?? "Recent posts",
      posts,
    ).trim();
  },
  prompt: ({ blok }) => renderPrompt(asBlok(blok)),
  proof_item: ({ blok }) => {
    const label = getString(blok.label);
    const value = getString(blok.value);
    if (!label || !value) {
      return "";
    }

    return `- **${value}** ${label}`;
  },
  public_event: ({ blok }) => renderPublicEvent(asBlok(blok)),
  public_events: async ({ blok, renderChildren }) => {
    const events = await renderChildren(blok.events);
    if (!events) {
      return "";
    }

    return cleanMarkdown(`## Speaking\n\n${events}`);
  },
  rich_text: ({ blok }) => richTextToMarkdown(blok.content),
  section: async ({ blok, renderChildren }) => renderChildren(blok.body),
  similar_articles: () => "",
  snippet: ({ blok }) => renderSnippet(asBlok(blok)),
  social_link: ({ blok }) => renderSocialLink(asBlok(blok)),
  social_links: async ({ blok, renderChildren }) => {
    const links = Array.isArray(blok.links)
      ? blok.links.filter((link) => {
          return (
            typeof link === "object" &&
            link !== null &&
            (link as { on_contact?: unknown }).on_contact !== false
          );
        })
      : blok.links;

    return joinMarkdownBlocks([
      getString(blok.heading) ? `## ${getString(blok.heading)}` : undefined,
      await renderChildren(links),
    ]);
  },
  stat_item: ({ blok }) => renderStatItem(asBlok(blok)),
  stat_strip: async ({ blok, renderChildren }) => renderChildren(blok.items),
  stream_band: ({ blok }) => renderStreamBand(asBlok(blok)),
  summary_trio: ({ blok }) => renderSummaryTrio(asBlok(blok)),
  table_of_contents: () => "",
  typography: ({ blok }) => renderTypography(asBlok(blok)),
  vertical_spacing: () => "",
  site_settings: () => "",
} as const;

export const BlokMarkdownRenderer = createBlokMarkdownRenderer(blokMarkdown);

export const renderBlokMarkdown = async ({
  blok,
  pathname,
  story,
}: {
  blok: SbBlokData;
  pathname: string;
  story: { name?: string | null; content?: unknown };
}): Promise<string> => {
  return BlokMarkdownRenderer({
    blok,
    pathname,
    story: {
      name: story.name ?? undefined,
      content: story.content,
    },
  });
};
