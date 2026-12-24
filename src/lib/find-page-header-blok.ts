import type { PageHeaderBlokData } from "@/bloks/PageHeaderBlok";
import type { StoryData } from "@/storyblok/lib";

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

export const findPageHeaderBlok = (
  story: StoryData | null | undefined,
): PageHeaderBlokData | null => {
  if (!story) {
    return null;
  }

  const visit = (value: unknown): PageHeaderBlokData | null => {
    if (Array.isArray(value)) {
      for (const item of value) {
        const found = visit(item);
        if (found) {
          return found;
        }
      }
      return null;
    }

    if (!isRecord(value)) {
      return null;
    }

    if (value.component === "page_header") {
      return value as PageHeaderBlokData;
    }

    for (const nested of Object.values(value)) {
      const found = visit(nested);
      if (found) {
        return found;
      }
    }

    return null;
  };

  return visit(story.content);
};

export const hasRenderablePageHeader = (
  blok: PageHeaderBlokData | null,
): blok is PageHeaderBlokData & { title: string } => {
  return typeof blok?.title === "string" && blok.title.trim().length > 0;
};
