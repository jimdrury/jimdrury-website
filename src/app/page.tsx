import type { Metadata } from "next";
import { draftMode } from "next/headers";
import type { FC } from "react";
import { Render } from "@/app/[...slug]/_components/render/render";
import { fetchStoryBySlug } from "@/app/[...slug]/_helpers/story";
import { buildStaticPageMetadata, MISSING_STORY_METADATA } from "@/lib/seo";
import { HOME_PAGE_TITLE } from "@/lib/site";

export const generateMetadata = async (): Promise<Metadata> => {
  const { isEnabled } = await draftMode();
  const version = isEnabled ? "draft" : "published";
  const story = await fetchStoryBySlug({ slug: "home", version });

  if (!story) {
    return MISSING_STORY_METADATA;
  }

  const metadata = buildStaticPageMetadata({ story, slug: "home" });
  const metaTitle =
    typeof story.content === "object" &&
    story.content !== null &&
    "meta_title" in story.content &&
    typeof story.content.meta_title === "string" &&
    story.content.meta_title.trim().length > 0
      ? story.content.meta_title.trim()
      : HOME_PAGE_TITLE;

  return {
    ...metadata,
    title: { absolute: metaTitle },
    alternates: {
      ...metadata.alternates,
      canonical: "/",
    },
    openGraph: {
      ...metadata.openGraph,
      title: metaTitle,
      url: "/",
    },
    twitter: {
      ...metadata.twitter,
      title: metaTitle,
    },
  };
};

const Page: FC<PageProps<"/">> = async () => {
  return <Render storySlug="home" pathname="/" />;
};

export default Page;
