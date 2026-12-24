/** @vitest-environment node */

import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { proxy } from "./proxy";

const FUTURE = "2099-01-01T00:00:00.000Z";
const RELEASED = "2020-01-01T00:00:00.000Z";
const FUTURE_SLUGS = [
  "devin-dreaming-agent-memory-review-the-writes",
  "agent-written-tests-marking-own-homework",
] as const;

const articlePaths = (slug: string): string[] => {
  return [
    `/blog/${slug}`,
    `/blog/ai/${slug}`,
    `/blog/general/${slug}`,
    `/blog/ai/${slug}/markdown`,
    `/blog/ai/${slug}/opengraph-image`,
    `/blog/ai/${slug}/twitter-image`,
    `/blog/${slug}.md`,
    `/blog/ai/${slug}.md`,
  ];
};

const storyResponse = (
  firstPublishedAt: string,
  component = "article",
): Response => {
  return new Response(
    JSON.stringify({
      story: {
        content: { component },
        first_published_at: firstPublishedAt,
      },
    }),
    { status: 200, headers: { "content-type": "application/json" } },
  );
};

const requestFor = (pathname: string, cookie?: string): NextRequest => {
  return new NextRequest(`https://www.jimdrury.co.uk${pathname}`, {
    headers: cookie ? { cookie } : undefined,
  });
};

describe("proxy article release gate", () => {
  const originalToken = process.env.STORYBLOK_ACCESS_TOKEN;
  let requestedPaths: string[] = [];

  afterEach(() => {
    vi.unstubAllGlobals();
    requestedPaths = [];
    if (originalToken === undefined) {
      delete process.env.STORYBLOK_ACCESS_TOKEN;
    } else {
      process.env.STORYBLOK_ACCESS_TOKEN = originalToken;
    }
  });

  const stubStory = (firstPublishedAt: string, status = 200): void => {
    process.env.STORYBLOK_ACCESS_TOKEN = "test-token";
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = new URL(String(input));
        if (url.pathname === "/article-not-found") {
          return new Response("<html>Page not found</html>", {
            status: 200,
            headers: { "content-type": "text/html; charset=utf-8" },
          });
        }

        if (url.hostname === "www.jimdrury.co.uk") {
          return new Response("<html>ok</html>", {
            status: 200,
            headers: {
              "content-type": "text/html; charset=utf-8",
              vary: "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch",
            },
          });
        }

        requestedPaths.push(url.pathname);
        if (status === 404) {
          return new Response(null, { status: 404 });
        }

        return storyResponse(firstPublishedAt);
      }),
    );
  };

  it.each(FUTURE_SLUGS)(
    "rewrites unreleased %s to a real 404 before any route runs",
    async (slug) => {
      stubStory(FUTURE);

      for (const pathname of articlePaths(slug)) {
        const response = await proxy(requestFor(pathname));

        expect(response.status).toBe(404);
        expect(response.headers.get("x-robots-tag")).toBe("noindex");
        await expect(response.text()).resolves.toContain("Page not found");
      }

      expect(requestedPaths).toEqual(
        articlePaths(slug).map(() => `/v2/cdn/stories/blog/${slug}`),
      );
    },
  );

  it("lets a released article through on the bare slug and its aliases", async () => {
    const slug = "mcp-tools-as-processes";
    stubStory(RELEASED);

    for (const pathname of articlePaths(slug)) {
      const response = await proxy(requestFor(pathname));

      if (pathname === `/blog/ai/${slug}.md`) {
        expect(response.headers.get("x-middleware-rewrite")).toContain(
          `/blog/ai/${slug}/markdown`,
        );
        continue;
      }

      expect(response.headers.get("x-middleware-rewrite")).toBeNull();
      if (
        pathname.endsWith("/markdown") ||
        pathname.endsWith("/opengraph-image") ||
        pathname.endsWith("/twitter-image")
      ) {
        expect(response.headers.get("x-middleware-next")).toBe("1");
        continue;
      }

      expect(response.status).toBe(200);
      expect(response.headers.get("vary")).toContain("Accept");
    }
  });

  it("does not fetch or block the blog index, pagination, or sitemap", async () => {
    stubStory(FUTURE);

    const pagination = await proxy(requestFor("/blog/page/2"));
    const sitemap = await proxy(requestFor("/blog/sitemap.xml"));
    const blog = await proxy(requestFor("/blog"));

    expect(pagination.headers.get("x-middleware-next")).toBe("1");
    expect(sitemap.headers.get("x-middleware-next")).toBe("1");
    expect(blog.status).toBe(200);
    expect(blog.headers.get("vary")).toContain("Accept");
    expect(requestedPaths).toEqual([]);
  });

  it("blocks a missing canonical story and leaves a missing bare slug alone", async () => {
    stubStory(FUTURE, 404);
    const slug = "devin-dreaming-agent-memory-review-the-writes";

    const canonical = await proxy(requestFor(`/blog/ai/${slug}`));
    const bare = await proxy(requestFor(`/blog/${slug}`));

    expect(canonical.status).toBe(404);
    await expect(canonical.text()).resolves.toContain("Page not found");
    expect(bare.status).toBe(200);
    expect(bare.headers.get("vary")).toContain("Accept");
    expect(bare.headers.get("x-middleware-rewrite")).toBeNull();
  });

  it("fails closed for canonical article routes when Storyblok cannot be reached", async () => {
    process.env.STORYBLOK_ACCESS_TOKEN = "test-token";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("network");
      }),
    );

    const canonical = await proxy(
      requestFor("/blog/ai/devin-dreaming-agent-memory-review-the-writes"),
    );
    const bare = await proxy(
      requestFor("/blog/devin-dreaming-agent-memory-review-the-writes"),
    );

    expect(canonical.status).toBe(404);
    await expect(canonical.text()).resolves.toContain("Page not found");
    expect(bare.headers.get("x-middleware-next")).toBe("1");
    expect(bare.headers.get("x-middleware-rewrite")).toBeNull();
  });

  it("skips the lookup for a draft preview cookie", async () => {
    stubStory(FUTURE);

    const response = await proxy(
      requestFor(
        "/blog/devin-dreaming-agent-memory-review-the-writes",
        "__prerender_bypass=1",
      ),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("vary")).toContain("Accept");
    expect(requestedPaths).toEqual([]);
  });

  it("rewrites homepage and about markdown Accept requests", async () => {
    stubStory(RELEASED);

    const home = await proxy(
      new NextRequest("https://www.jimdrury.co.uk/", {
        headers: { accept: "text/markdown" },
      }),
    );
    const about = await proxy(
      new NextRequest("https://www.jimdrury.co.uk/about", {
        headers: { accept: "text/markdown" },
      }),
    );

    expect(home.headers.get("x-middleware-rewrite")).toContain(
      "/markdown/home",
    );
    expect(about.headers.get("x-middleware-rewrite")).toContain(
      "/markdown/about",
    );
    expect(home.headers.get("vary")).toContain("Accept");
  });

  it("rewrites projects, contact, and blog markdown Accept requests", async () => {
    stubStory(RELEASED);

    const projects = await proxy(
      new NextRequest("https://www.jimdrury.co.uk/projects", {
        headers: { accept: "text/markdown" },
      }),
    );
    const contact = await proxy(
      new NextRequest("https://www.jimdrury.co.uk/contact", {
        headers: { accept: "text/markdown" },
      }),
    );
    const blog = await proxy(
      new NextRequest("https://www.jimdrury.co.uk/blog", {
        headers: { accept: "text/markdown" },
      }),
    );

    expect(projects.headers.get("x-middleware-rewrite")).toContain(
      "/markdown/projects",
    );
    expect(contact.headers.get("x-middleware-rewrite")).toContain(
      "/markdown/contact",
    );
    expect(blog.headers.get("x-middleware-rewrite")).toContain(
      "/markdown/blog",
    );
  });

  it("adds Accept to Vary on negotiated HTML responses", async () => {
    stubStory(RELEASED);

    for (const pathname of [
      "/",
      "/about",
      "/projects",
      "/contact",
      "/blog",
      "/blog/ai/mcp-tools-as-processes",
    ]) {
      const response = await proxy(requestFor(pathname));

      expect(response.status).toBe(200);
      expect(response.headers.get("vary")).toContain("Accept");
      expect(response.headers.get("vary")).toContain("rsc");
    }
  });

  it("forwards POST method and body when replaying negotiated HTML", async () => {
    stubStory(RELEASED);
    const fetchMock = vi.mocked(fetch);
    const body = JSON.stringify([{ story: "preview" }, "/about", 1]);

    const response = await proxy(
      new NextRequest("https://www.jimdrury.co.uk/about", {
        method: "POST",
        headers: {
          "content-type": "text/plain;charset=UTF-8",
          "next-action": "renderStoryPreview",
        },
        body,
      }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("vary")).toContain("Accept");

    const replayCall = fetchMock.mock.calls.find(([input, init]) => {
      const url = String(input);
      return (
        url === "https://www.jimdrury.co.uk/about" &&
        typeof init === "object" &&
        init !== null &&
        "method" in init
      );
    });

    expect(replayCall).toBeDefined();
    const replayInit = replayCall?.[1] as RequestInit & { duplex?: string };
    expect(replayInit.method).toBe("POST");
    expect(replayInit.body).toBeDefined();
    await expect(new Response(replayInit.body).text()).resolves.toBe(body);
  });

  it("does not replay HTML when the internal Vary header is already set", async () => {
    stubStory(RELEASED);

    const response = await proxy(
      new NextRequest("https://www.jimdrury.co.uk/", {
        headers: { "x-internal-html-vary": "1" },
      }),
    );

    expect(response.headers.get("x-middleware-next")).toBe("1");
    expect(response.headers.get("vary")).toContain("Accept");
  });

  it("returns a markdown 404 for an unknown path", async () => {
    stubStory(FUTURE, 404);

    const response = await proxy(
      new NextRequest("https://www.jimdrury.co.uk/this-page-does-not-exist", {
        headers: { accept: "text/markdown" },
      }),
    );

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    await expect(response.text()).resolves.toContain("/sitemap.xml");
  });

  it("rewrites an unknown HTML path to the server-rendered not-found page", async () => {
    stubStory(FUTURE, 404);

    const response = await proxy(requestFor("/this-page-does-not-exist"));

    expect(response.status).toBe(404);
    expect(response.headers.get("x-robots-tag")).toBe("noindex");
    await expect(response.text()).resolves.toContain("Page not found");
  });

  it("does not treat metadata routes as missing pages", async () => {
    stubStory(FUTURE, 404);

    for (const pathname of [
      "/opengraph-image",
      "/twitter-image",
      "/icon",
      "/apple-icon",
    ]) {
      const response = await proxy(requestFor(pathname));

      expect(response.headers.get("x-middleware-next")).toBe("1");
      expect(response.headers.get("x-middleware-rewrite")).toBeNull();
    }

    expect(requestedPaths).toEqual([]);
  });
});
