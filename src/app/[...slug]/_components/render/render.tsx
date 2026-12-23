import "server-only";

import dynamic from "next/dynamic";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import type { FC } from "react";

import { isUnreleasedPublishedArticle } from "@/lib/article-release";
import { StoryContent } from "@/storyblok/renderer";
import { fetchStoryBySlug } from "../../_helpers/story";
import { ArticleBreadcrumbJsonLd } from "../json-ld/article-breadcrumb-json-ld";
import { ArticleJsonLd } from "../json-ld/article-json-ld";
import { BlogIndexJsonLd } from "../json-ld/blog-index-json-ld";
import { OrganizationJsonLd } from "../json-ld/organization-json-ld";
import { PersonJsonLd } from "../json-ld/person-json-ld";
import { StaticPageJsonLd } from "../json-ld/static-page-json-ld";

const StoryPreview = dynamic(() =>
  import("@/storyblok/preview").then((mod) => mod.StoryPreview),
);

type RenderProps = {
  storySlug: string;
  pathname: string;
};

export const Render: FC<RenderProps> = async ({ storySlug, pathname }) => {
  const { isEnabled } = await draftMode();
  const version = isEnabled ? "draft" : "published";
  const story = await fetchStoryBySlug({ slug: storySlug, version });

  if (!story || (!isEnabled && (await isUnreleasedPublishedArticle(story)))) {
    notFound();
  }

  const storyContent = (
    <>
      <StaticPageJsonLd story={story} storySlug={storySlug} />
      <BlogIndexJsonLd storySlug={storySlug} pathname={pathname} />
      <ArticleJsonLd story={story} />
      <ArticleBreadcrumbJsonLd story={story} />
      <OrganizationJsonLd storySlug={storySlug} />
      <PersonJsonLd storySlug={storySlug} />
      <StoryContent mode={version} pathname={pathname} story={story} />
    </>
  );

  if (!isEnabled) {
    return storyContent;
  }

  return (
    <StoryPreview pathname={pathname} storyId={story.id ?? 0} story={story}>
      {storyContent}
    </StoryPreview>
  );
};
