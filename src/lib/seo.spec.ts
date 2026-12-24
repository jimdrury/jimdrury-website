import { describe, expect, it, vi } from "vitest";
import { getDefaultStoryCategory } from "@/lib/blog";

vi.mock("@/lib/blog", () => {
  return {
    getDefaultStoryCategory: vi.fn(() => undefined),
  };
});

vi.mock("@/lib/read-time", () => {
  return {
    estimateWordCount: () => 0,
  };
});

vi.mock("@/storyblok/blog-listings-utils", () => {
  return {
    getFeaturedImageAsset: vi.fn(() => null),
    parseStoryblokImageDimensions: vi.fn(() => null),
  };
});

const makeStory = (overrides: Partial<Record<string, unknown>> = {}) => {
  return {
    id: 42,
    uuid: "story-uuid",
    name: "Your Claude Code setup is probably wrong...",
    slug: "your-claude-code-setup-is-probably-wrong-ill-tell-you-why",
    full_slug:
      "blog/ai/your-claude-code-setup-is-probably-wrong-ill-tell-you-why",
    content: {
      component: "article",
      body: [],
    },
    ...overrides,
  };
};

describe("buildOrganizationJsonLd", () => {
  it("returns expected Organization schema for homepage", async () => {
    const { buildOrganizationJsonLd } = await import("@/lib/seo");
    const jsonLd = buildOrganizationJsonLd();

    expect(jsonLd).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Jim Drury",
      url: "https://www.jimdrury.co.uk",
      logo: "https://www.jimdrury.co.uk/logo.png",
      description:
        "Latest writing, ideas, and technical deep dives from Jim Drury.",
    });

    expect(jsonLd.contactPoint).toBeUndefined();

    expect(jsonLd.sameAs).toEqual([
      "https://www.linkedin.com/in/jimdrury",
      "https://x.com/jim_drury",
      "https://github.com/jimdrury",
    ]);
  });
});

describe("buildProjectsPageJsonLd", () => {
  it("describes the flagship schema package", async () => {
    const { buildProjectsPageJsonLd } = await import("@/lib/seo");

    expect(buildProjectsPageJsonLd()).toMatchObject({
      "@type": "CollectionPage",
      url: "https://www.jimdrury.co.uk/projects",
      mainEntity: {
        "@type": "SoftwareSourceCode",
        name: "@jimdrury/storyblok-component-schema",
        version: "0.7.3",
      },
    });
  });
});

describe("buildContactPageJsonLd", () => {
  it("emits ContactPage schema with social profiles and no email", async () => {
    const { buildContactPageJsonLd } = await import("@/lib/seo");
    const jsonLd = buildContactPageJsonLd();

    expect(jsonLd["@type"]).toBe("ContactPage");
    expect(JSON.stringify(jsonLd)).not.toMatch(/email|telephone|mailto/i);
  });
});

describe("buildPersonJsonLd", () => {
  it("uses a person headshot image URL", async () => {
    const { buildPersonJsonLd } = await import("@/lib/seo");
    const jsonLd = buildPersonJsonLd();

    expect(jsonLd).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Jim Drury",
      url: "https://www.jimdrury.co.uk/about",
      image:
        "https://a.storyblok.com/f/291093583118629/1463x3182/3fe55ff77b/profile-picture-full.jpg?cv=1774741806321",
    });
    expect(jsonLd.award).toEqual([
      "Storyblok Most Valued Professional 2027, Changemaker",
      "Virgin Media O2 Innovation Trailblazer 2026",
      "Storyblok Most Valued Professional 2026, Changemaker",
      "Storyblok Most Valued Professional 2025",
      "Innovation of the Year 2025 — Storyblok React Native Live",
    ]);
  });
});

describe("buildArticleJsonLd", () => {
  it("uses Organization publisher with logo", async () => {
    const { buildArticleJsonLd } = await import("@/lib/seo");
    const jsonLd = buildArticleJsonLd(makeStory() as never);

    expect(jsonLd.publisher).toMatchObject({
      "@type": "Organization",
      name: "Jim Drury",
      url: "https://www.jimdrury.co.uk",
      logo: {
        "@type": "ImageObject",
        url: "https://www.jimdrury.co.uk/logo.png",
      },
    });
  });

  it("builds a BlogPosting from story timestamps, tags, and the canonical url", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue("ai");
    const { buildArticleJsonLd, validateBlogPostingJsonLd } = await import(
      "@/lib/seo"
    );
    const jsonLd = buildArticleJsonLd(
      makeStory({
        first_published_at: "2026-03-01 08:00:00",
        published_at: "2026-03-02T09:30:00.000Z",
        tag_list: ["nextjs", "ai", "nextjs"],
        content: {
          component: "article",
          body: [],
          excerpt: "Visible excerpt",
          meta_description: "Search description",
        },
      }) as never,
    );

    expect(jsonLd.datePublished).toBe("2026-03-01T08:00:00.000Z");
    expect(jsonLd.dateModified).toBe("2026-03-02T09:30:00.000Z");
    expect(jsonLd.keywords).toEqual(["nextjs", "ai"]);
    expect(jsonLd.description).toBe("Search description");
    expect(jsonLd.author).toMatchObject({
      "@type": "Person",
      name: "Jim Drury",
      url: "https://www.jimdrury.co.uk/about",
    });
    expect(jsonLd.mainEntityOfPage).toMatchObject({
      "@type": "WebPage",
      "@id":
        "https://www.jimdrury.co.uk/blog/ai/your-claude-code-setup-is-probably-wrong-ill-tell-you-why",
    });
    expect(jsonLd.image).toMatchObject({
      "@type": "ImageObject",
      url: "https://www.jimdrury.co.uk/blog/ai/your-claude-code-setup-is-probably-wrong-ill-tell-you-why/opengraph-image",
    });
    expect(validateBlogPostingJsonLd(jsonLd)).toEqual([]);
  });

  it("keeps dateModified at least as late as datePublished", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue("ai");
    const { buildArticleJsonLd, validateBlogPostingJsonLd } = await import(
      "@/lib/seo"
    );
    const jsonLd = buildArticleJsonLd(
      makeStory({
        first_published_at: "2026-10-09T08:00:00.000Z",
        published_at: "2026-10-05T15:12:27.890Z",
        tag_list: ["ai"],
        content: {
          component: "article",
          body: [],
          excerpt: "Visible excerpt",
        },
      }) as never,
    );

    expect(jsonLd.datePublished).toBe("2026-10-09T08:00:00.000Z");
    expect(jsonLd.dateModified).toBe("2026-10-09T08:00:00.000Z");
    expect(validateBlogPostingJsonLd(jsonLd)).toEqual([]);
  });

  it("accepts a featured image and reports no schema rule violations", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue("ai");
    const listings = await import("@/storyblok/blog-listings-utils");
    vi.mocked(listings.getFeaturedImageAsset).mockReturnValueOnce({
      filename: "https://a.storyblok.com/f/1/1200x630/abc/hero.png",
      alt: "Hero illustration",
    } as never);
    vi.mocked(listings.parseStoryblokImageDimensions).mockReturnValueOnce({
      width: 1200,
      height: 630,
    });
    const { buildArticleJsonLd, validateBlogPostingJsonLd } = await import(
      "@/lib/seo"
    );
    const jsonLd = buildArticleJsonLd(
      makeStory({
        first_published_at: "2026-03-01T08:00:00.000Z",
        published_at: "2026-03-02T09:30:00.000Z",
        tag_list: ["ai"],
        content: {
          component: "article",
          body: [],
          excerpt: "Visible excerpt",
        },
      }) as never,
    );

    expect(jsonLd.image).toMatchObject({
      "@type": "ImageObject",
      url: "https://a.storyblok.com/f/1/1200x630/abc/hero.png",
    });
    expect(jsonLd.description).toBe("Visible excerpt");
    expect(validateBlogPostingJsonLd(jsonLd)).toEqual([]);
  });
});

describe("getArticlePath", () => {
  it("returns the categorized /blog/[category]/[slug] route", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue("ai");
    const { getArticlePath } = await import("@/lib/seo");

    expect(getArticlePath(makeStory() as never)).toBe(
      "/blog/ai/your-claude-code-setup-is-probably-wrong-ill-tell-you-why",
    );
  });

  it("refuses untagged articles instead of emitting /blog/null", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue(null);
    const { getArticlePath, getArticlesWithPath } = await import("@/lib/seo");
    const untagged = makeStory({ slug: "untagged-article" });
    const path = getArticlePath(untagged as never);
    const interpolatedNullHref = `/blog/${null}/${untagged.slug}`;

    expect(interpolatedNullHref).toBe("/blog/null/untagged-article");
    expect(path).toBeNull();
    expect(path).not.toBe(interpolatedNullHref);
    expect(getArticlesWithPath([untagged as never])).toEqual([]);
  });

  it("omits untagged stories from listing hrefs", async () => {
    vi.mocked(getDefaultStoryCategory).mockImplementation((story) => {
      return story.slug === "tagged" ? "nextjs" : null;
    });
    const { getArticlesWithPath } = await import("@/lib/seo");
    const hrefs = getArticlesWithPath([
      makeStory({ slug: "untagged-article" }) as never,
      makeStory({ slug: "tagged" }) as never,
    ]).map((item) => item.path);

    expect(hrefs).toEqual(["/blog/nextjs/tagged"]);
    expect(hrefs.join()).not.toContain("/blog/null");
  });
});

describe("getStaticPagePath", () => {
  it("maps home to the site root", async () => {
    const { getStaticPagePath } = await import("@/lib/seo");

    expect(getStaticPagePath("home")).toBe("/");
    expect(getStaticPagePath(["home"])).toBe("/");
  });

  it("prefixes other slugs with a slash", async () => {
    const { getStaticPagePath } = await import("@/lib/seo");

    expect(getStaticPagePath("about")).toBe("/about");
    expect(getStaticPagePath(["work", "talks"])).toBe("/work/talks");
  });
});

describe("MISSING_STORY_METADATA", () => {
  it("asks crawlers not to index or follow missing stories", async () => {
    const { MISSING_STORY_METADATA } = await import("@/lib/seo");

    expect(MISSING_STORY_METADATA).toEqual({
      robots: {
        index: false,
        follow: false,
      },
    });
  });
});

describe("buildArticleBreadcrumbJsonLd", () => {
  it("returns home, blog, category, and article breadcrumb items", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue("ai");
    const { buildArticleBreadcrumbJsonLd } = await import("@/lib/seo");
    const jsonLd = buildArticleBreadcrumbJsonLd(makeStory() as never);

    expect(jsonLd).toMatchObject({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.jimdrury.co.uk",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://www.jimdrury.co.uk/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI",
          item: "https://www.jimdrury.co.uk/blog/ai",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Your Claude Code setup is probably wrong...",
          item: "https://www.jimdrury.co.uk/blog/ai/your-claude-code-setup-is-probably-wrong-ill-tell-you-why",
        },
      ],
    });
    expect(JSON.stringify(jsonLd)).toContain(
      '"item":"https://www.jimdrury.co.uk/blog/ai"',
    );
  });

  it("omits the article crumb when no public categorized path exists", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue(null);
    const { buildArticleBreadcrumbJsonLd } = await import("@/lib/seo");
    const jsonLd = buildArticleBreadcrumbJsonLd(makeStory() as never);

    expect(jsonLd).toMatchObject({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.jimdrury.co.uk",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://www.jimdrury.co.uk/blog",
        },
      ],
    });
    expect(JSON.stringify(jsonLd)).not.toContain("/blog/null");
    expect(JSON.stringify(jsonLd)).not.toContain(
      '"item":"https://www.jimdrury.co.uk/blog/ai"',
    );
    expect(JSON.stringify(jsonLd)).not.toContain(
      "/blog/your-claude-code-setup-is-probably-wrong-ill-tell-you-why",
    );
  });
});

describe("static page descriptions", () => {
  it("uses a specific description for home, about, and the blog", async () => {
    const { buildBlogIndexMetadata, buildStaticPageMetadata } = await import(
      "@/lib/seo"
    );
    const page = {
      name: "Home",
      content: { component: "page" },
    };

    expect(
      buildStaticPageMetadata({ story: page, slug: "home" }).description,
    ).toBe(
      "Jim Drury is Head of Platform Innovation at Virgin Media O2. He writes about Next.js, TypeScript, and agentic engineering with people still in the loop.",
    );
    expect(
      buildStaticPageMetadata({
        story: { ...page, name: "About Me" },
        slug: "about",
      }).description,
    ).toBe(
      "About Jim Drury, Head of Platform Innovation at Virgin Media O2, including talks, awards, and the work behind composable platforms and AI agents.",
    );
    expect(
      buildStaticPageMetadata({
        story: { ...page, name: "Blog" },
        slug: "blog",
      }).description,
    ).toBe(
      "Stories, insights, and experiments on Next.js, TypeScript, and AI coding agents from Jim Drury.",
    );
    expect(buildBlogIndexMetadata(1).description).toBe(
      "Stories, insights, and experiments on Next.js, TypeScript, and AI coding agents from Jim Drury.",
    );
    expect(
      buildStaticPageMetadata({ story: page, slug: "home" }).openGraph,
    ).toMatchObject({
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Jim Drury",
        },
      ],
    });
    expect(
      buildStaticPageMetadata({ story: page, slug: "home" }).twitter,
    ).toMatchObject({
      images: ["/twitter-image"],
    });
  });

  it("prefers a Storyblok meta description over the page fallback", async () => {
    const { buildStaticPageMetadata } = await import("@/lib/seo");

    expect(
      buildStaticPageMetadata({
        story: {
          name: "Home",
          content: {
            component: "page",
            meta_description: "Custom home summary.",
          },
        },
        slug: "home",
      }).description,
    ).toBe("Custom home summary.");
  });

  it("uses the privacy policy meta description without changing other pages", async () => {
    const { buildStaticPageMetadata } = await import("@/lib/seo");

    expect(
      buildStaticPageMetadata({
        story: { name: "Privacy Policy", content: { component: "page" } },
        slug: "legal/privacy-policy",
      }).description,
    ).toBe(
      "How jimdrury.co.uk collects, uses and protects your information, including what Vercel Analytics records and the rights you have under the UK GDPR.",
    );
  });

  it("uses the projects page description", async () => {
    const { buildStaticPageMetadata } = await import("@/lib/seo");

    expect(
      buildStaticPageMetadata({
        story: { name: "Projects", content: { component: "page" } },
        slug: "projects",
      }).description,
    ).toMatch(/Terraform-style TypeScript DSL/);
  });

  it("falls back to the page title for other routes", async () => {
    const { buildStaticPageMetadata } = await import("@/lib/seo");

    expect(
      buildStaticPageMetadata({
        story: { name: "Work", content: { component: "page" } },
        slug: "work",
      }).description,
    ).toBe("Work by Jim Drury.");
  });

  it("builds article metadata for article stories instead of an empty object", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue("ai");
    const { buildStaticPageMetadata } = await import("@/lib/seo");
    const story = makeStory({
      tag_list: ["ai"],
      first_published_at: "2026-01-01T00:00:00.000Z",
    });

    expect(
      buildStaticPageMetadata({
        story,
        slug: `blog/${story.slug}`,
      }),
    ).toMatchObject({
      title: story.name,
      alternates: {
        canonical: `/blog/ai/${story.slug}`,
      },
    });
  });
});

describe("buildBlogCategoryMetadata", () => {
  it("uses a formatted category label in the document title", async () => {
    const { buildBlogCategoryMetadata } = await import("@/lib/seo");

    expect(buildBlogCategoryMetadata({ category: "ai", page: 1 }).title).toBe(
      "Blog category: AI",
    );
    expect(
      buildBlogCategoryMetadata({ category: "ai", page: 1 }).description,
    ).toBe(
      "My honest take on building with AI, covering coding agents, MCP, Claude Code, evals and the platforms worth your time, with the hype gently punctured.",
    );
    expect(
      buildBlogCategoryMetadata({ category: "nextjs", page: 2 }).title,
    ).toBe("Blog category: Next.js - Page 2");
    expect(
      buildBlogCategoryMetadata({ category: "ai", page: 2 }).alternates,
    ).toEqual({
      canonical: "/blog/ai/page/2",
      types: { "application/rss+xml": "/blog/rss.xml" },
    });
  });

  it("noindexes thin category archives when asked", async () => {
    const { buildBlogCategoryMetadata } = await import("@/lib/seo");
    const metadata = buildBlogCategoryMetadata({
      category: "ui",
      page: 1,
      indexable: false,
    });

    expect(metadata.robots).toMatchObject({
      index: false,
      follow: true,
    });
    expect(metadata.title).toBe("Blog category: UI");
  });

  it("includes default social images on category archives", async () => {
    const { buildBlogCategoryMetadata } = await import("@/lib/seo");
    const metadata = buildBlogCategoryMetadata({ category: "ai", page: 1 });

    expect(metadata.openGraph).toMatchObject({
      images: [{ url: "/blog/opengraph-image", alt: "Blog" }],
    });
    expect(metadata.twitter).toMatchObject({
      images: ["/blog/twitter-image"],
    });
  });
});

describe("static page social images", () => {
  it("points about and legal pages at their own cards", async () => {
    const { buildStaticPageMetadata } = await import("@/lib/seo");

    expect(
      buildStaticPageMetadata({
        story: { name: "About Me", content: { component: "page" } },
        slug: "about",
      }).openGraph,
    ).toMatchObject({
      images: [{ url: "/about/opengraph-image", alt: "About Me" }],
    });
    expect(
      buildStaticPageMetadata({
        story: { name: "Privacy Policy", content: { component: "page" } },
        slug: "legal/privacy-policy",
      }).openGraph,
    ).toMatchObject({
      images: [
        { url: "/legal/privacy-policy/opengraph-image", alt: "Privacy Policy" },
      ],
    });
  });

  it("uses the article title as the generated image alt", async () => {
    vi.mocked(getDefaultStoryCategory).mockReturnValue("ai");
    const { buildArticleMetadata } = await import("@/lib/seo");
    const story = makeStory({
      name: "Your MCP is the agent's BFF now",
      slug: "your-mcp-is-the-agents-bff-now",
      tag_list: ["ai"],
    });

    expect(buildArticleMetadata(story as never).openGraph).toMatchObject({
      images: [{ alt: "Your MCP is the agent's BFF now" }],
    });
  });
});
