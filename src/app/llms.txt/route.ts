import "server-only";

import { isUnreleasedPublishedArticle } from "@/lib/article-release";
import { getArticlePath } from "@/lib/seo";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";
import { getStoryblokApi, getStoryblokCv } from "@/storyblok";
import type { BlogStory } from "@/storyblok/blog-listings-utils";

type LlmsStory = {
  name?: string;
  slug?: string;
  full_slug?: string;
  tag_list?: string[];
  first_published_at?: string | null;
  published_at?: string | null;
  content?: {
    meta_description?: string;
    excerpt?: string;
    component?: string;
  };
};

const FALLBACK_SUMMARIES: Record<string, string> = {
  home: "Jim Drury is Head of Platform Innovation at Virgin Media O2. He writes about Next.js, TypeScript, and agentic engineering with people still in the loop.",
  about:
    "About Jim Drury, Head of Platform Innovation at Virgin Media O2, including talks, awards, and the work behind composable platforms and AI agents.",
  blog: "Stories, insights, and experiments on Next.js, TypeScript, and AI coding agents from Jim Drury.",
  projects:
    "Terraform-style TypeScript DSL for managing Storyblok components as code, plus other public Storyblok repositories.",
  contact:
    "Get in touch with Jim Drury about speaking, workshops, collaboration, Storyblok, Next.js and agentic engineering, via GitHub, LinkedIn, Twitter or YouTube.",
};

const toPublicPath = (story: LlmsStory): string | null => {
  if (story.content?.component === "article") {
    return getArticlePath(story as BlogStory);
  }

  const normalized = (story.full_slug ?? "").replace(/\/$/, "");
  if (!normalized || normalized === "home") {
    return "/";
  }

  return `/${normalized}`;
};

const storySummary = (story: LlmsStory): string => {
  const slug = (story.full_slug ?? "").replace(/\/$/, "") || "home";
  const meta = story.content?.meta_description?.trim();
  if (meta) {
    return meta;
  }

  const excerpt = story.content?.excerpt?.trim();
  if (excerpt) {
    return excerpt;
  }

  return FALLBACK_SUMMARIES[slug] ?? `${story.name ?? "Page"} by ${SITE_NAME}.`;
};

const loadPublishedStories = async (): Promise<LlmsStory[]> => {
  try {
    const storyblokApi = getStoryblokApi();
    const stories: LlmsStory[] = [];
    let page = 1;

    while (true) {
      const response = (await storyblokApi.get("cdn/stories", {
        version: "published",
        cv: getStoryblokCv(),
        page,
        per_page: 100,
      })) as { data?: { stories?: LlmsStory[] } };

      const batch = response.data?.stories ?? [];
      stories.push(...batch);
      if (batch.length < 100) {
        break;
      }
      page += 1;
    }

    const visible: LlmsStory[] = [];
    for (const story of stories) {
      const slug = (story.full_slug ?? "").replace(/\/$/, "");
      if (
        slug === "site_settings" ||
        story.content?.component === "site_settings"
      ) {
        continue;
      }

      if (await isUnreleasedPublishedArticle(story)) {
        continue;
      }

      visible.push(story);
    }

    return visible;
  } catch {
    return [];
  }
};

const GET = async () => {
  const stories = await loadPublishedStories();
  const storyLinks =
    stories.length > 0
      ? stories.flatMap((story) => {
          const path = toPublicPath(story);
          if (!path) {
            return [];
          }

          const name = story.name?.trim() || path;
          return [
            `- [${name}](${SITE_ORIGIN}${path === "/" ? "/" : path}): ${storySummary(story)}`,
          ];
        })
      : [
          `- [Home](${SITE_ORIGIN}/): ${FALLBACK_SUMMARIES.home}`,
          `- [About](${SITE_ORIGIN}/about): ${FALLBACK_SUMMARIES.about}`,
          `- [Blog](${SITE_ORIGIN}/blog): ${FALLBACK_SUMMARIES.blog}`,
          `- [Projects](${SITE_ORIGIN}/projects): ${FALLBACK_SUMMARIES.projects}`,
          `- [Contact](${SITE_ORIGIN}/contact): ${FALLBACK_SUMMARIES.contact}`,
        ];

  const body = [
    `# ${SITE_NAME}`,
    "",
    "> Personal website and technology blog by Jim Drury.",
    "",
    "## Crawler guidance",
    "# Allow crawling of all public blog content",
    "Allow: /blog/*",
    "Allow: /",
    "Allow: /about",
    "Allow: /projects",
    "Allow: /contact",
    "",
    "# Disallow crawling of system paths",
    "Disallow: /api/",
    "Disallow: /private/",
    "Disallow: /draft/",
    "Disallow: /.env",
    "Disallow: /node_modules/",
    "",
    "## Primary content map",
    "# Sitemap location",
    `- [Sitemap index](${SITE_ORIGIN}/sitemap.xml)`,
    `- [Blog sitemap](${SITE_ORIGIN}/blog/sitemap.xml)`,
    `- [Blog index](${SITE_ORIGIN}/blog)`,
    `- [About](${SITE_ORIGIN}/about)`,
    `- [Projects](${SITE_ORIGIN}/projects)`,
    `- [Contact](${SITE_ORIGIN}/contact)`,
    `- [RSS](${SITE_ORIGIN}/blog/rss.xml)`,
    "",
    "## Published stories",
    ...storyLinks,
    "",
    "## Structured sources",
    `- [robots.txt](${SITE_ORIGIN}/robots.txt)`,
    "",
    "## Markdown article format",
    `- Preferred: [Markdown articles](${SITE_ORIGIN}/blog/<category>/<slug>.md)`,
    `- [Homepage](${SITE_ORIGIN}/): Accept: text/markdown`,
    `- [About](${SITE_ORIGIN}/about): Accept: text/markdown`,
    `- [Projects](${SITE_ORIGIN}/projects): Accept: text/markdown`,
    `- [Contact](${SITE_ORIGIN}/contact): Accept: text/markdown`,
    `- [Blog](${SITE_ORIGIN}/blog): Accept: text/markdown`,
    "",
    "## When to use",
    "Use this site for Jim Drury's writing on Next.js, TypeScript, Storyblok, design systems, and agentic engineering.",
    "",
    "## Site focus",
    "- Next.js, TypeScript, Storyblok, design systems, and agentic engineering",
    "",
    "## Author",
    "- Jim Drury",
    "- Head of Platform Innovation, Virgin Media O2",
    `- [LinkedIn](https://www.linkedin.com/in/jimdrury)`,
    `- [Twitter](https://x.com/jim_drury)`,
    `- [GitHub](https://github.com/jimdrury)`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
};

export { GET };
