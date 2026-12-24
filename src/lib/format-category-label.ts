const KNOWN_CATEGORY_LABELS: Readonly<Record<string, string>> = {
  ai: "AI",
  api: "API",
  "agents-md": "AGENTS.md",
  ci: "CI",
  cms: "CMS",
  css: "CSS",
  devops: "DevOps",
  dx: "DX",
  mcp: "MCP",
  "next-js": "Next.js",
  nextjs: "Next.js",
  okf: "OKF",
  rag: "RAG",
  typescript: "TypeScript",
  ui: "UI",
  webmcp: "WebMCP",
  xstate: "XState",
};

export const formatCategoryLabel = (category: string): string => {
  const trimmed = category.trim();
  if (!trimmed) {
    return "General";
  }

  const knownFullLabel = KNOWN_CATEGORY_LABELS[trimmed.toLowerCase()];
  if (knownFullLabel) {
    return knownFullLabel;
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
