import "server-only";
import type { FC } from "react";

import { PageHeader } from "@/components/page-header";
import {
  type SbBlokData,
  type StoryblokRichTextNode,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";
import { BlokRenderer, RichText } from "@/storyblok/renderer";

type PageHeaderBlokData = SbBlokData & {
  badge?: SbBlokData[];
  title?: string;
  subtitle?: StoryblokRichTextNode;
};

type PageHeaderBlokProps = StoryRenderProps & {
  blok: PageHeaderBlokData;
};

const hasRichTextContent = (
  doc: StoryblokRichTextNode | undefined,
): doc is StoryblokRichTextNode => {
  if (doc?.type !== "doc") return false;
  const content = doc.content;
  if (!Array.isArray(content) || content.length === 0) return false;
  return content.some((node) => {
    if (!("content" in node) || !Array.isArray(node.content)) {
      return false;
    }

    return node.content.some(
      (child) =>
        "text" in child &&
        typeof child.text === "string" &&
        child.text.length > 0,
    );
  });
};

export const PageHeaderBlok: FC<PageHeaderBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  if (!blok.title) {
    return null;
  }

  const subtitle = hasRichTextContent(blok.subtitle) ? (
    <RichText doc={blok.subtitle} pathname={pathname} story={story} />
  ) : null;
  const badge = blok.badge?.map((nestedBlok) => (
    <BlokRenderer
      blok={nestedBlok}
      key={nestedBlok._uid}
      pathname={pathname}
      story={story}
    />
  ));

  return (
    <div {...storyblokEditable(blok)}>
      <PageHeader badge={badge} title={blok.title} subtitle={subtitle} />
    </div>
  );
};
