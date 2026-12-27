import "server-only";
import { type FC, type ReactElement, use } from "react";
import { RichText } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryblokRichTextNode,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type RichTextBlokData = SbBlokData & {
  content?: StoryblokRichTextNode;
};

type RichTextBlokProps = StoryRenderProps & {
  blok: RichTextBlokData;
};

const getCachedRichText = async (
  doc: StoryblokRichTextNode,
  pathname: string,
  story: RichTextBlokProps["story"],
): Promise<ReactElement> => {
  "use cache";
  return <RichText doc={doc} pathname={pathname} story={story} />;
};

export const RichTextBlok: FC<RichTextBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  if (!blok.content) {
    return null;
  }

  return (
    <div
      {...storyblokEditable(blok)}
      className="prose prose-invert max-w-none text-pretty text-[var(--text-primary)] leading-[30px] prose-p:leading-[30px] prose-li:leading-[30px] prose-p:my-6 prose-ul:my-6 prose-ol:my-6 prose-blockquote:my-6 prose-pre:my-6 prose-figure:my-6 prose-table:my-6 [&>:first-child]:mt-0 [&>:last-child]:mb-0 richtext-external-link-indicator [&_h1]:text-balance [&_h2]:text-balance [&_h3]:text-balance [&_h4]:text-balance [&_h2]:font-[family-name:var(--font-bricolage)] [&_h3]:font-[family-name:var(--font-bricolage)] [&_ul>li::marker]:text-[var(--text-accent-aa)] [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-[var(--inline-code-bg)] [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-[family-name:var(--font-jetbrains)] [&_:not(pre)>code]:text-[var(--inline-code-fg)] [&_:not(pre)>code]:whitespace-nowrap [&_:not(pre)>code]:max-sm:whitespace-normal [&_:not(pre)>code]:max-sm:break-words [&_:not(pre)>code]:before:content-none [&_:not(pre)>code]:after:content-none [&_blockquote]:border-[var(--border-subtle)] [&_blockquote]:no-underline [&_blockquote_a]:font-bold [&_blockquote_a]:no-underline [&_a]:text-[var(--text-accent-aa)]"
    >
      {use(getCachedRichText(blok.content, pathname, story))}
    </div>
  );
};
