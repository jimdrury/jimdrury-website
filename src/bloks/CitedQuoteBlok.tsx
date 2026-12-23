import "server-only";
import { type FC, type ReactElement, use } from "react";
import { CitedQuote } from "@/components/cited-quote";
import { HeroQuote } from "@/components/hero-quote";
import { getSafeHref } from "@/lib/assert-safe-href";
import {
  type SbBlokData,
  type StoryblokRichTextNode,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type CitedQuoteBlokData = SbBlokData & {
  quote?: StoryblokRichTextNode;
  citation?: string;
  citation_context?: string;
  href?: string;
};

type CitedQuoteBlokProps = StoryRenderProps & {
  blok: CitedQuoteBlokData;
};

const getCachedQuote = async (
  quote: StoryblokRichTextNode,
  pathname: string,
  story: CitedQuoteBlokProps["story"],
): Promise<ReactElement> => {
  "use cache";
  // Dynamic import breaks the circular dep: renderer.tsx → CitedQuoteBlok → renderer.tsx
  const { RichText } = await import("@/storyblok/renderer");
  return <RichText doc={quote} pathname={pathname} story={story} />;
};

export const CitedQuoteBlok: FC<CitedQuoteBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  if (!blok.quote || !blok.citation) {
    return null;
  }

  const quote = use(getCachedQuote(blok.quote, pathname, story));
  const href = getSafeHref(blok.href) ?? undefined;
  const sharedProps = {
    ...storyblokEditable(blok),
    quote,
    citation: blok.citation,
    citation_context: blok.citation_context,
    href,
  };

  if (pathname === "/") {
    return <HeroQuote {...sharedProps} />;
  }

  return <CitedQuote {...sharedProps} />;
};
