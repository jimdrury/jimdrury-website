import "server-only";
import type { FC } from "react";
import { Prompt } from "@/components/prompt";
import { RichText } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryblokRichTextNode,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";
import { richTextToPlainText } from "@/storyblok/richtext-to-plain-text";

type PromptBlokData = SbBlokData & {
  title?: string;
  content?: StoryblokRichTextNode;
  enable_copy_to_clipboard?: boolean;
};

type PromptBlokProps = StoryRenderProps & {
  blok: PromptBlokData;
};

const buildCopyText = (title: string | undefined, body: string): string => {
  const trimmed = body.trimEnd();
  if (!title) return trimmed;
  return `<${title}>\n${trimmed}\n</${title}>`;
};

export const PromptBlok: FC<PromptBlokProps> = ({ blok, pathname, story }) => {
  if (!blok.content) {
    return null;
  }

  const copyText = blok.enable_copy_to_clipboard
    ? buildCopyText(blok.title, richTextToPlainText(blok.content))
    : undefined;

  return (
    <Prompt {...storyblokEditable(blok)} title={blok.title} copyText={copyText}>
      <RichText doc={blok.content} pathname={pathname} story={story} />
    </Prompt>
  );
};
