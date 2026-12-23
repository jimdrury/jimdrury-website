const KNOWN_CATEGORY_LABELS: Readonly<Record<string, string>> = {
  ai: "AI",
  api: "API",
  cms: "CMS",
  css: "CSS",
  mcp: "MCP",
  nextjs: "Next.js",
  typescript: "TypeScript",
};

export const formatCategoryLabel = (category: string): string => {
  const trimmed = category.trim();
  if (!trimmed) {
    return "General";
  }

  return trimmed
    .split(/[\s-]+/g)
    .filter((segment) => segment.length > 0)
    .map((segment) => {
      const normalizedSegment = segment.toLowerCase();
      const knownLabel = KNOWN_CATEGORY_LABELS[normalizedSegment];
      if (knownLabel) {
        return knownLabel;
      }
      const [first = "", ...rest] = segment;
      return first.toUpperCase() + rest.join("");
    })
    .join(" ");
};
