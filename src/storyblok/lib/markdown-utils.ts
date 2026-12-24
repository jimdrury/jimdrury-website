import { getSafeHref } from "@/lib/assert-safe-href";
import { normalizeEscapedNewlines } from "@/lib/normalize-escaped-newlines";

export type StoryblokBlok = {
  _uid?: string;
  component?: string;
  [key: string]: unknown;
};

export type StoryblokRichTextMarkdownNode = {
  type?: string;
  text?: string;
  marks?: { type?: string; attrs?: Record<string, unknown> }[];
  attrs?: Record<string, unknown>;
  content?: StoryblokRichTextMarkdownNode[];
};

export const isObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

export const isBlok = (value: unknown): value is StoryblokBlok => {
  return isObject(value) && typeof value.component === "string";
};

export const getString = (value: unknown): string | undefined => {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

export const cleanMarkdown = (value: string): string => {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

export const escapeInlineText = (value: string): string => {
  return value.replace(/([\\`*_[\]<>])/g, "\\$1");
};

export const prefixMarkdownLines = (value: string, prefix: string): string => {
  return value
    .split("\n")
    .map((line) => `${prefix}${line}`)
    .join("\n");
};

export const joinMarkdownBlocks = (
  parts: Array<string | undefined>,
): string => {
  return cleanMarkdown(
    parts.filter((part): part is string => Boolean(part?.trim())).join("\n\n"),
  );
};

export const renderSafeMarkdownLink = (
  label: string,
  href: unknown,
): string => {
  const safeHref = getSafeHref(typeof href === "string" ? href : undefined);
  if (!safeHref) {
    return label;
  }

  return `[${label}](${safeHref})`;
};

export { getSafeHref, normalizeEscapedNewlines };
