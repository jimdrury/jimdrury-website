import "server-only";

import Link from "next/link";
import type { FC } from "react";
import { AuroraBackground } from "@/components/aurora-background";
import { Button } from "@/components/button";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { getArticlePath } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { getLatestArticlesSeed } from "@/storyblok/blog-listings";
import type { BlogStory } from "@/storyblok/blog-listings-utils";

export interface ArticleNavigationProps {
  currentStory: BlogStory;
  version: "draft" | "published";
}

const getStoryTimestamp = (story: BlogStory): number => {
  const value = story.first_published_at ?? story.published_at;
  if (!value) {
    return 0;
  }

  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const sortStoriesByPublishDateDesc = (stories: BlogStory[]): BlogStory[] => {
  return [...stories].sort((left, right) => {
    const timestampDiff = getStoryTimestamp(right) - getStoryTimestamp(left);
    if (timestampDiff !== 0) {
      return timestampDiff;
    }

    const leftKey = left.uuid ?? left.slug ?? left.full_slug;
    const rightKey = right.uuid ?? right.slug ?? right.full_slug;
    return leftKey.localeCompare(rightKey);
  });
};

export const ArticleNavigation: FC<ArticleNavigationProps> = async ({
  currentStory,
  version,
}) => {
  const stories = sortStoriesByPublishDateDesc(
    await getLatestArticlesSeed(version),
  ).filter((story) => getArticlePath(story) !== null);
  const currentIndex = stories.findIndex((story) => {
    return story.id === currentStory.id || story.uuid === currentStory.uuid;
  });

  let previousStory: BlogStory | undefined;
  let nextStory: BlogStory | undefined;

  if (currentIndex >= 0) {
    previousStory = stories[currentIndex + 1];
    nextStory = stories[currentIndex - 1];
  } else {
    const currentTimestamp = getStoryTimestamp(currentStory);
    previousStory = stories.find((story) => {
      return getStoryTimestamp(story) < currentTimestamp;
    });
    nextStory = stories.find((story) => {
      return getStoryTimestamp(story) > currentTimestamp;
    });
  }

  const nextHref = nextStory ? getArticlePath(nextStory) : null;
  const previousHref = previousStory ? getArticlePath(previousStory) : null;

  if (!previousHref && !nextHref) {
    return null;
  }

  if (nextStory && nextHref) {
    return (
      <nav
        className="relative overflow-hidden bg-[var(--action-primary-active)] py-12"
        aria-label="Article navigation"
      >
        <AuroraBackground variant="orange" />
        <div
          className={cn(
            "relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between",
            HERO_CONTENT_INNER_CLASS,
          )}
        >
          <div className="max-w-[920px]">
            <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-bold tracking-[1.2px] text-black">
              UP NEXT
            </p>
            <p className="mt-2 font-[family-name:var(--font-bricolage)] text-[28px] font-extrabold leading-[1.1] tracking-[-0.9px] text-black md:text-[34px]">
              {nextStory.name}
            </p>
          </div>
          <Button asChild variant="dark">
            <Link href={nextHref}>Read post →</Link>
          </Button>
        </div>
      </nav>
    );
  }

  return (
    <nav
      className={cn(
        "flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] py-8",
        HERO_CONTENT_INNER_CLASS,
      )}
      aria-label="Article navigation"
    >
      {previousHref ? (
        <Button asChild variant="tertiary" size="small">
          <Link href={previousHref}>Previous post</Link>
        </Button>
      ) : (
        <span />
      )}
    </nav>
  );
};
