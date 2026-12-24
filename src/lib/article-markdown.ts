import "server-only";

import { getSafeHref } from "@/lib/assert-safe-href";
import {
  formatStoryDate,
  getDefaultStoryCategory,
  getStoryDateTime,
} from "@/lib/blog";
import { normalizeEscapedNewlines } from "@/lib/normalize-escaped-newlines";
import {
  getArticleCanonicalUrl,
  getArticleExcerpt,
  getArticlePath,
} from "@/lib/seo";
import { ARTICLE_END_CTA_MARKDOWN } from "@/lib/site";
import type { BlogStory } from "@/storyblok/blog-listings-utils";

type StoryblokBlok = {
  _uid?: string;
  component?: string;
  [key: string]: unknown;
};

type StoryblokRichTextNode = {
  type?: string;
  text?: string;
  marks?: { type?: string; attrs?: Record<string, unknown> }[];
  attrs?: Record<string, unknown>;
  content?: StoryblokRichTextNode[];
};

const isObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const isBlok = (value: unknown): value is StoryblokBlok => {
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

const escapeInlineText = (value: string): string => {
  return value.replace(/([\\`*_[\]<>])/g, "\\$1");
};

const applyTextMarks = (
  text: string,
  marks: StoryblokRichTextNode["marks"],
): string => {
  if (!marks?.length) {
    return escapeInlineText(text);
  }

  let output = escapeInlineText(text);

  for (const mark of marks) {
    if (!mark?.type) {
      continue;
    }

    if (mark.type === "code") {
      output = `\`${output.replace(/`/g, "\\`")}\``;
      continue;
    }

    if (mark.type === "bold") {
      output = `**${output}**`;
      continue;
    }

    if (mark.type === "italic") {
      output = `*${output}*`;
      continue;
    }

    if (mark.type === "strike") {
      output = `~~${output}~~`;
      continue;
    }

    if (mark.type === "link") {
      const href = getSafeHref(getString(mark.attrs?.href));
      if (href) {
        output = `[${output}](${href})`;
      }
    }
  }

  return output;
};

const renderRichTextInline = (node: StoryblokRichTextNode): string => {
  if (node.type === "text" && typeof node.text === "string") {
    return applyTextMarks(node.text, node.marks);
  }

  if (node.type === "hard_break") {
    return "  \n";
  }

  if (!Array.isArray(node.content)) {
    return "";
  }

  return node.content.map(renderRichTextInline).join("");
};

const prefixLines = (value: string, prefix: string): string => {
  return value
    .split("\n")
    .map((line) => `${prefix}${line}`)
    .join("\n");
};

const renderRichTextBlock = (
  node: StoryblokRichTextNode,
  listDepth = 0,
): string => {
  const children = Array.isArray(node.content) ? node.content : [];

  if (node.type === "paragraph") {
    return renderRichTextInline(node).trim();
  }

  if (node.type === "heading") {
    const rawLevel = node.attrs?.level;
    const level =
      typeof rawLevel === "number" && Number.isFinite(rawLevel) ? rawLevel : 2;
    const headingLevel = Math.min(6, Math.max(1, level));
    const headingText = renderRichTextInline(node).trim();
    return `${"#".repeat(headingLevel)} ${headingText}`;
  }

  if (node.type === "blockquote") {
    const body = renderRichTextBlocks(children, listDepth);
    return prefixLines(body, "> ");
  }

  if (node.type === "code_block" || node.type === "codeBlock") {
    const language = getString(node.attrs?.class)
      ?.replace(/^language-/, "")
      .toLowerCase();
    const code = normalizeEscapedNewlines(
      children.map((child) => child.text ?? "").join(""),
    );
    return `\`\`\`${language ?? ""}\n${code}\n\`\`\``;
  }

  if (node.type === "horizontal_rule") {
    return "---";
  }

  if (node.type === "bullet_list" || node.type === "ordered_list") {
    const ordered = node.type === "ordered_list";
    const indent = "  ".repeat(listDepth);
    const listLines = children
      .filter((child) => child.type === "list_item")
      .map((item, index) => {
        const marker = ordered ? `${index + 1}.` : "-";
        const itemBody = renderRichTextBlocks(item.content ?? [], listDepth + 1)
          .replace(/\n{3,}/g, "\n\n")
          .trim();
        if (!itemBody) {
          return `${indent}${marker}`;
        }

        const [firstLine, ...rest] = itemBody.split("\n");
        const head = `${indent}${marker} ${firstLine}`;
        if (rest.length === 0) {
          return head;
        }

        const continuation = rest
          .map((line) => `${indent}   ${line}`)
          .join("\n");

        return `${head}\n${continuation}`;
      });

    return listLines.join("\n");
  }

  if (node.type === "list_item") {
    return renderRichTextBlocks(children, listDepth + 1);
  }

  return renderRichTextBlocks(children, listDepth);
};

const renderRichTextBlocks = (
  nodes: StoryblokRichTextNode[],
  listDepth = 0,
): string => {
  const blocks = nodes
    .map((node) => renderRichTextBlock(node, listDepth))
    .filter((value) => value.trim().length > 0);

  return blocks.join("\n\n");
};

const renderRichText = (doc: unknown): string => {
  if (!isObject(doc)) {
    return "";
  }

  const root = doc as StoryblokRichTextNode;
  const content = Array.isArray(root.content) ? root.content : [];
  return cleanLines(renderRichTextBlocks(content));
};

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
  const content = renderRichText(blok.content);
  if (!content) {
    return title ? `> **${title}**` : "";
  }

  const body = prefixLines(content, "> ");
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
  const quote = renderRichText(blok.quote);
  const citation = getString(blok.citation);
  const citationContext = getString(blok.citation_context);
  if (!quote && !citation) {
    return "";
  }

  const quoteBody = quote ? prefixLines(quote, "> ") : "";
  const details = [citation, citationContext].filter(Boolean).join(", ");
  if (!details) {
    return quoteBody;
  }

  return `${quoteBody}\n>\n> — ${details}`;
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
  const parts = [
    getString(blok.title) ? `## ${getString(blok.title)}` : undefined,
    renderStringList("Recognition", blok.recognition),
    renderStringList("Speaking", blok.speaking),
    renderStringList("Career", blok.career),
  ].filter((part): part is string => Boolean(part));

  return cleanLines(parts.join("\n\n"));
};

const renderAward = (blok: StoryblokBlok): string => {
  const title = getString(blok.title);
  if (!title) {
    return "";
  }

  const year = getString(blok.year);
  const company = getString(blok.company);
  const description = renderRichText(blok.description);
  const heading = [year, title, company].filter(Boolean).join(" · ");
  return description ? `### ${heading}\n\n${description}` : `### ${heading}`;
};

const renderAccolades = (blok: StoryblokBlok): string => {
  const title = getString(blok.title) ?? "Accolades";
  const awards = renderNestedBloks(blok.awards);
  if (!awards) {
    return "";
  }

  return cleanLines(`## ${title}\n\n${awards}`);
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

const renderPublicEvents = (blok: StoryblokBlok): string => {
  if (!Array.isArray(blok.events)) {
    return "";
  }

  const events = blok.events
    .filter(isBlok)
    .map(renderPublicEvent)
    .filter((value) => value.length > 0);
  if (events.length === 0) {
    return "";
  }

  return cleanLines(`## Speaking\n\n${events.join("\n")}`);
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
  const description = renderRichText(blok.description);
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

const renderStatStrip = (blok: StoryblokBlok): string => {
  const items = renderNestedBloks(blok.items);
  return items;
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
  return [
    eyebrow,
    `## ${title}`,
    ctaLabel && ctaUrl ? `[${ctaLabel}](${ctaUrl})` : ctaLabel,
  ]
    .filter((part): part is string => Boolean(part))
    .join("\n\n");
};

const renderNestedBloks = (value: unknown): string => {
  if (!Array.isArray(value)) {
    return "";
  }

  const blocks = value.filter(isBlok).map(renderBlok).filter(Boolean);
  return cleanLines(blocks.join("\n\n"));
};

const renderBlok = (blok: StoryblokBlok): string => {
  if (blok.component === "typography") {
    return renderTypography(blok);
  }

  if (blok.component === "rich_text") {
    return renderRichText(blok.content);
  }

  if (blok.component === "prompt") {
    return renderPrompt(blok);
  }

  if (blok.component === "snippet") {
    return renderSnippet(blok);
  }

  if (blok.component === "image") {
    return renderImage(blok);
  }

  if (blok.component === "cited_quote") {
    return renderCitedQuote(blok);
  }

  if (blok.component === "mermaid") {
    return renderMermaid(blok);
  }

  if (blok.component === "summary_trio") {
    return renderSummaryTrio(blok);
  }

  if (blok.component === "award") {
    return renderAward(blok);
  }

  if (blok.component === "accolades") {
    return renderAccolades(blok);
  }

  if (blok.component === "public_event") {
    return renderPublicEvent(blok);
  }

  if (blok.component === "public_events") {
    return renderPublicEvents(blok);
  }

  if (blok.component === "career_history_item") {
    return renderCareerHistoryItem(blok);
  }

  if (blok.component === "stat_item") {
    return renderStatItem(blok);
  }

  if (blok.component === "content_band") {
    const parts = [
      renderNestedBloks(blok.heading),
      renderNestedBloks(blok.aside),
      renderNestedBloks(blok.body),
    ].filter((part) => part.length > 0);
    return cleanLines(parts.join("\n\n"));
  }

  if (blok.component === "grid") {
    return renderNestedBloks(blok.items ?? blok.columns ?? blok.body);
  }

  if (blok.component === "grid_item") {
    return renderNestedBloks(blok.body);
  }

  if (blok.component === "stat_strip") {
    return renderStatStrip(blok);
  }

  if (blok.component === "stream_band") {
    return renderStreamBand(blok);
  }

  if (blok.component === "divider") {
    return "---";
  }

  if (
    blok.component === "article" ||
    blok.component === "page" ||
    blok.component === "section" ||
    blok.component === "box" ||
    blok.component === "hero" ||
    blok.component === "page_header" ||
    blok.component === "vertical_spacing"
  ) {
    const parts = [
      getString(blok.eyebrow),
      renderNestedBloks(blok.header),
      renderNestedBloks(blok.badge),
      renderNestedBloks(blok.title),
      renderNestedBloks(blok.blurb),
      renderRichText(blok.subtitle),
      renderNestedBloks(blok.pre_content),
      renderNestedBloks(blok.body),
      renderNestedBloks(blok.items),
      renderNestedBloks(blok.columns),
      renderNestedBloks(blok.post_content),
      renderNestedBloks(blok.overlay),
    ].filter((part) => typeof part === "string" && part.length > 0);
    return cleanLines(parts.join("\n\n"));
  }

  const nestedValues = Object.values(blok)
    .map(renderNestedBloks)
    .filter((part) => part.length > 0);
  return cleanLines(nestedValues.join("\n\n"));
};

const buildFrontMatter = (story: BlogStory): string => {
  const lines = ["---"];
  addYamlField(lines, "title", story.name);
  addYamlField(lines, "slug", story.slug);
  addYamlField(lines, "path", getArticlePath(story) ?? undefined);
  addYamlField(
    lines,
    "canonical_url",
    getArticleCanonicalUrl(story) ?? undefined,
  );
  addYamlField(lines, "published_at", getStoryDateTime(story));
  addYamlField(lines, "published_label", formatStoryDate(story));
  addYamlField(lines, "category", getDefaultStoryCategory(story) ?? undefined);
  addYamlField(lines, "excerpt", getArticleExcerpt(story));

  if (Array.isArray(story.tag_list) && story.tag_list.length > 0) {
    lines.push("tags:");
    for (const tag of story.tag_list
      .map((value) => value.trim())
      .filter(Boolean)) {
      lines.push(`  - ${yamlScalar(tag)}`);
    }
  }

  lines.push("---");
  return lines.join("\n");
};

export const renderArticleMarkdown = (story: BlogStory): string => {
  const body = renderNestedBloks(story.content.body);
  const frontMatter = buildFrontMatter(story);
  const fallbackHeading = `# ${story.name}`;
  const content = body.length > 0 ? body : fallbackHeading;

  return `${frontMatter}\n\n${content}\n\n${ARTICLE_END_CTA_MARKDOWN}\n`;
};

export const renderPageMarkdown = (story: {
  name?: string | null;
  content?: unknown;
}): string => {
  const title = getString(story.name) ?? "Page";
  const content = isObject(story.content) ? story.content : {};
  const body = isBlok(content)
    ? renderBlok(content)
    : [renderNestedBloks(content.header), renderNestedBloks(content.body)]
        .filter((part) => part.length > 0)
        .join("\n\n");
  const heading = `# ${title}`;
  const markdown = body.length > 0 ? `${heading}\n\n${body}` : heading;

  return `${cleanLines(markdown)}\n`;
};
