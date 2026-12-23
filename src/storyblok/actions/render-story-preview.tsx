"use server";

import { draftMode } from "next/headers";
import type { ReactElement } from "react";
import type { StoryData } from "@/storyblok/lib";
import { StoryPreviewRender } from "@/storyblok/preview/story-preview-render";
import { REGISTERED_BLOK_COMPONENTS } from "@/storyblok/renderer";

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const readComponent = (content: unknown): string | undefined => {
  if (!isRecord(content) || typeof content.component !== "string") {
    return undefined;
  }

  return content.component;
};

const isStoryData = (value: unknown): value is StoryData => {
  return isRecord(value) && "content" in value;
};

export const renderStoryPreview = async (
  story: unknown,
  pathname: string,
  expectedStoryId: number,
): Promise<ReactElement | null> => {
  if (!isStoryData(story)) {
    return null;
  }

  if (typeof story.id !== "number" || story.id !== expectedStoryId) {
    return null;
  }

  const component = readComponent(story.content);
  if (!component || !REGISTERED_BLOK_COMPONENTS.has(component)) {
    return null;
  }

  const { isEnabled } = await draftMode();

  if (!isEnabled) {
    return null;
  }

  return <StoryPreviewRender pathname={pathname} story={story} />;
};
