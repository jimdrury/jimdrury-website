import "server-only";
import { draftMode } from "next/headers";
import type { FC, ReactNode } from "react";
import { ArticleAuthor } from "@/components/article-author";
import { ArticleHero } from "@/components/article-hero";
import { ArticleNavigation } from "@/components/article-navigation";
import { ArticleShare } from "@/components/article-share";
import { ArticleStats } from "@/components/article-stats";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { SimilarArticles } from "@/components/similar-articles";
import { TableOfContents } from "@/components/table-of-contents";
import { Typography } from "@/components/typography";
import { estimateReadTime } from "@/lib/read-time";
import { getArticleStructuredData } from "@/lib/seo";
import { getSimilarArticleItems } from "@/lib/similar-articles";
import { asBlogStory } from "@/lib/story-render-context";
import { cn } from "@/lib/utils";
import { sanitizeStoryblokFocusValue } from "@/storyblok/asset-focus";
import { transformStoryblokImage } from "@/storyblok/image-transform";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";
import { BlokRenderer } from "@/storyblok/renderer";
import type { StoryblokAsset } from "@/storyblok/types";

const HERO_WIDTH = 2592;
const HERO_HEIGHT = 1120;
const HERO_QUALITY = 80;

type ImageBlokData = SbBlokData & {
  image?: StoryblokAsset;
};

type ArticleBlokData = SbBlokData & {
  body?: SbBlokData[];
  pre_content?: SbBlokData[];
  post_content?: SbBlokData[];
  featured_image?: ImageBlokData[];
  categories?: string[];
  excerpt?: string;
  published_at?: string;
  updated_at?: string;
  story_name?: string;
};

type ArticleBlokProps = StoryRenderProps & {
  blok: ArticleBlokData;
};

const renderRail = (
  bloks: SbBlokData[] | undefined,
  fallback: ReactNode,
  { pathname, story }: StoryRenderProps,
): ReactNode => {
  if (!bloks || bloks.length === 0) {
    return fallback;
  }

  return bloks.map((nestedBlok) => (
    <BlokRenderer
      blok={nestedBlok}
      key={nestedBlok._uid}
      pathname={pathname}
      story={story}
    />
  ));
};

export const ArticleBlok: FC<ArticleBlokProps> = async ({
  blok,
  pathname,
  story,
}) => {
  const currentStory = asBlogStory(story);
  const title = blok.story_name ?? currentStory?.name;
  const featuredImage = blok.featured_image?.[0]?.image;
  const featuredSrc = featuredImage?.filename;
  const readTime = estimateReadTime(blok.body);
  const categories = blok.categories ?? currentStory?.tag_list ?? [];
  const normalizedCategories = categories.filter(
    (value) => value.trim().length > 0,
  );
  const excerpt = blok.excerpt?.trim();
  const structured = currentStory
    ? getArticleStructuredData(currentStory)
    : null;
  const publishedAt = structured?.datePublished;
  const updatedAt = structured?.dateModified;
  const description = structured?.description;
  const markExcerptAsDescription = Boolean(
    excerpt && description && excerpt === description,
  );
  const { isEnabled } = await draftMode();
  const version = isEnabled ? "draft" : "published";
  const postContent = blok.post_content;
  const hasPostContent = Boolean(postContent && postContent.length > 0);
  const shareUrl = structured?.canonicalUrl ?? "";
  const shareTitle = title ?? currentStory?.name ?? "";
  const similarItems =
    !hasPostContent && currentStory
      ? await getSimilarArticleItems({
          currentStory,
          version,
          count: 3,
        })
      : [];

  return (
    <article
      {...storyblokEditable(blok)}
      itemScope
      itemType="https://schema.org/BlogPosting"
    >
      {description ? (
        <meta itemProp="description" content={description} />
      ) : null}
      {updatedAt ? <meta itemProp="dateModified" content={updatedAt} /> : null}
      {structured && structured.keywords.length > 0 ? (
        <meta itemProp="keywords" content={structured.keywords.join(", ")} />
      ) : null}
      {normalizedCategories.length > 0 ? (
        <meta itemProp="articleSection" content={normalizedCategories[0]} />
      ) : null}
      {structured?.canonicalUrl ? (
        <link itemProp="mainEntityOfPage" href={structured.canonicalUrl} />
      ) : null}
      <span
        itemProp="author"
        itemScope
        itemType="https://schema.org/Person"
        className="sr-only"
      >
        <span itemProp="name">{structured?.authorName ?? "Jim Drury"}</span>
        <meta
          itemProp="url"
          content={structured?.authorUrl ?? "https://www.jimdrury.co.uk/about"}
        />
        <meta
          itemProp="jobTitle"
          content={structured?.authorJobTitle ?? "Head of Platform Innovation"}
        />
        {(
          structured?.authorSameAs ?? [
            "https://www.linkedin.com/in/jimdrury",
            "https://x.com/jim_drury",
            "https://github.com/jimdrury",
          ]
        ).map((url) => (
          <link key={url} itemProp="sameAs" href={url} />
        ))}
      </span>
      <span
        itemProp="publisher"
        itemScope
        itemType="https://schema.org/Organization"
        className="sr-only"
      >
        <span itemProp="name">{structured?.publisherName ?? "Jim Drury"}</span>
        <meta
          itemProp="url"
          content={structured?.publisherUrl ?? "https://www.jimdrury.co.uk"}
        />
        <span
          itemProp="logo"
          itemScope
          itemType="https://schema.org/ImageObject"
        >
          <meta
            itemProp="url"
            content={
              structured?.publisherLogoUrl ??
              "https://www.jimdrury.co.uk/logo.png"
            }
          />
        </span>
      </span>
      {title &&
        (featuredSrc ? (
          <ArticleHero
            src={transformStoryblokImage(featuredSrc, {
              width: HERO_WIDTH,
              height: HERO_HEIGHT,
              quality: HERO_QUALITY,
              focus: sanitizeStoryblokFocusValue(featuredImage?.focus),
            })}
            alt={
              featuredImage?.alt ||
              featuredImage?.meta_data?.alt ||
              "Featured image"
            }
            width={HERO_WIDTH}
            height={HERO_HEIGHT}
            title={title}
            excerpt={excerpt}
            categories={categories}
            publishedAt={publishedAt}
            publishedLabel={
              publishedAt
                ? new Intl.DateTimeFormat("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  })
                    .format(new Date(publishedAt))
                    .toUpperCase()
                : undefined
            }
            readTime={readTime}
            markExcerptAsDescription={markExcerptAsDescription}
          />
        ) : (
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-[72px]">
            <div className="article-headline">
              <Typography asChild size="6xl">
                <h1
                  className="!text-[var(--text-headline)]"
                  itemProp="headline"
                >
                  {title}
                </h1>
              </Typography>
            </div>
            {excerpt ? (
              <div className="article-description mt-3 text-balance lg:mt-4">
                <Typography asChild size="base">
                  <p
                    {...(markExcerptAsDescription
                      ? { itemProp: "description" }
                      : {})}
                  >
                    {excerpt}
                  </p>
                </Typography>
              </div>
            ) : null}
            <ArticleStats
              className="mt-4"
              includeDateMicrodata
              publishedAt={publishedAt}
              readTime={readTime}
            />
          </div>
        ))}
      <div className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-deep)]">
        <div
          className={cn(
            "flex flex-col gap-5 py-10 lg:flex-row lg:items-start lg:gap-24 lg:py-[68px]",
            HERO_CONTENT_INNER_CLASS,
          )}
        >
          <div className="flex flex-col gap-4 lg:hidden">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <ArticleAuthor variant="compact" />
              <ArticleShare
                title={shareTitle}
                url={shareUrl}
                variant="compact"
              />
            </div>
            {renderRail(
              blok.pre_content,
              <TableOfContents story={currentStory} />,
              {
                pathname,
                story,
              },
            )}
          </div>
          <section
            className="min-w-0 flex-1 space-y-5 lg:pb-4"
            itemProp="articleBody"
          >
            {blok.body?.map((nestedBlok) => (
              <BlokRenderer
                blok={nestedBlok}
                key={nestedBlok._uid}
                pathname={pathname}
                story={story}
              />
            ))}
          </section>
          <aside className="relative hidden w-[420px] shrink-0 pl-9 lg:block lg:self-start">
            <div
              aria-hidden
              className="absolute inset-y-0 left-0 w-px bg-[var(--border-subtle)]"
            />
            {renderRail(
              blok.pre_content,
              <TableOfContents story={currentStory} />,
              {
                pathname,
                story,
              },
            )}
            <ArticleAuthor />
            <ArticleShare title={shareTitle} url={shareUrl} />
          </aside>
        </div>
      </div>
      {currentStory ? (
        <ArticleNavigation currentStory={currentStory} version={version} />
      ) : null}
      {hasPostContent ? (
        renderRail(postContent, null, { pathname, story })
      ) : (
        <SimilarArticles items={similarItems} />
      )}
    </article>
  );
};
