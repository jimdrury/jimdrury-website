import type { SbBlokData, StoryData } from "./types";

export type BlokMarkdownRendererProps = {
  blok: SbBlokData;
  pathname: string;
  story: StoryData;
};

export type BlokMarkdownRenderer = (
  props: BlokMarkdownRendererProps,
) => Promise<string> | string;

export type BlokMarkdownComponent = (
  props: BlokMarkdownRendererProps & {
    renderBlok: BlokMarkdownRenderer;
    renderChildren: (value: unknown) => Promise<string>;
  },
) => Promise<string> | string;

export type BlokMarkdownMap = Record<string, BlokMarkdownComponent>;

export const createBlokMarkdownRenderer = (
  components: BlokMarkdownMap,
): BlokMarkdownRenderer => {
  const renderBlok: BlokMarkdownRenderer = async ({
    blok,
    pathname,
    story,
  }) => {
    const component = components[blok.component];

    if (!component) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`Markdown component ${blok.component} doesn't exist.`);
      }

      return "";
    }

    return component({
      blok,
      pathname,
      story,
      renderBlok,
      renderChildren: async (value: unknown) => {
        if (!Array.isArray(value)) {
          return "";
        }

        const parts: string[] = [];
        for (const nested of value) {
          if (
            typeof nested === "object" &&
            nested !== null &&
            "component" in nested &&
            typeof nested.component === "string"
          ) {
            const markdown = await renderBlok({
              blok: nested as SbBlokData,
              pathname,
              story,
            });
            if (markdown.trim()) {
              parts.push(markdown.trim());
            }
          }
        }

        return parts.join("\n\n");
      },
    });
  };

  return renderBlok;
};
