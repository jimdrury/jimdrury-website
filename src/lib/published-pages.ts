import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getPublishedPagesTag } from "@/lib/cache-tags";
import { getStoryblokApi, getStoryblokCv } from "@/storyblok";

type StoryblokPageListResponse = {
  data?: {
    stories?: Array<{
      full_slug?: string;
      is_folder?: boolean;
    }>;
  };
};

const PAGE_LIST_PER_PAGE = 100;

export const getPublishedPageParams = async (): Promise<
  { slug: string[] }[]
> => {
  "use cache";
  cacheLife("ultraLong");
  cacheTag(getPublishedPagesTag());

  const storyblokApi = getStoryblokApi();
  const params: { slug: string[] }[] = [];
  const seen = new Set<string>();
  let page = 1;

  while (true) {
    const response = (await storyblokApi.get("cdn/stories", {
      version: "published",
      content_type: "page",
      cv: getStoryblokCv(),
      page,
      per_page: PAGE_LIST_PER_PAGE,
    })) as StoryblokPageListResponse;

    const batch = response.data?.stories ?? [];
    for (const story of batch) {
      if (story.is_folder) {
        continue;
      }

      const fullSlug = (story.full_slug ?? "").replace(/\/$/, "");
      if (!fullSlug) {
        continue;
      }

      const slug = fullSlug.split("/").filter((segment) => segment.length > 0);
      if (slug.length === 0) {
        continue;
      }

      const key = slug.join("/");
      if (key === "site_settings" || seen.has(key)) {
        continue;
      }

      seen.add(key);
      params.push({ slug });
    }

    if (batch.length < PAGE_LIST_PER_PAGE) {
      break;
    }

    page += 1;
  }

  if (!seen.has("home")) {
    params.push({ slug: ["home"] });
  }

  if (params.length === 0) {
    return [{ slug: ["home"] }];
  }

  return params;
};

const DEDICATED_APP_SLUGS = new Set([
  "home",
  "projects",
  "contact",
  "site_settings",
]);

export const excludeHomeCatchAllParams = (
  params: { slug: string[] }[],
): { slug: string[] }[] => {
  return params.filter(({ slug }) => !DEDICATED_APP_SLUGS.has(slug.join("/")));
};
