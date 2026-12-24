const TAG_ALIASES: Readonly<Record<string, string>> = {
  "next-js": "nextjs",
};

export const REQUIRED_TAG_ARCHIVES = [
  "agents",
  "mcp",
  "typescript",
  "ai",
  "nextjs",
] as const;

export const MIN_INDEXABLE_TAG_POSTS = 2;

export const normalizeBlogTag = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[_\s]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
};

export const canonicalizeBlogTag = (value: string): string => {
  const slug = normalizeBlogTag(value);
  return TAG_ALIASES[slug] ?? slug;
};

export const getCanonicalBlogTagRedirect = (
  category: string,
): string | null => {
  const trimmed = category.trim();
  const canonical = canonicalizeBlogTag(trimmed);
  if (!canonical || canonical === trimmed) {
    return null;
  }

  return canonical;
};

export const isIndexableTagArchive = (count: number): boolean => {
  return count >= MIN_INDEXABLE_TAG_POSTS;
};

export const shouldIndexTagArchive = (tag: string, count: number): boolean => {
  const slug = canonicalizeBlogTag(tag);
  return (
    (REQUIRED_TAG_ARCHIVES as readonly string[]).includes(slug) ||
    isIndexableTagArchive(count)
  );
};
