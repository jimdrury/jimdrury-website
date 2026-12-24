const SITE_SUFFIX = /\s*\|\s*Jim Drury\s*$/i;

export const cleanSocialImageTitle = (
  value: string | null | undefined,
): string | undefined => {
  const trimmed = value?.replace(SITE_SUFFIX, "").trim();
  return trimmed && trimmed.length > 0 ? trimmed : undefined;
};

const titleFromSlug = (slug: string): string => {
  const leaf = slug.split("/").filter(Boolean).at(-1) ?? slug;
  return leaf
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

export const getCmsSocialImageTitle = ({
  slug,
  storyName,
}: {
  slug: string;
  storyName?: string | null;
}): string => {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  const cleanedName = cleanSocialImageTitle(storyName);

  switch (normalized) {
    case "":
    case "home":
      return "Jim Drury";
    case "blog":
      return "Blog";
    case "projects":
      return "Projects";
    case "contact":
      return "Contact";
    case "about":
      if (cleanedName === "About" || cleanedName === "About Me") {
        return cleanedName;
      }
      return cleanedName ?? "About";
    default:
      return cleanedName ?? titleFromSlug(normalized || "page");
  }
};
