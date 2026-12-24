import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  appendAcceptVary,
  MARKDOWN_CONTENT_TYPE,
  prefersMarkdown,
} from "@/lib/accept-markdown";
import {
  getArticleRoute,
  resolveArticleProxyAction,
} from "@/lib/article-request-gate";
import {
  INTERNAL_HTML_VARY_HEADER,
  isInternalHtmlVaryPass,
  isNegotiatedHtmlPath,
} from "@/lib/html-vary";
import { MARKDOWN_NOT_FOUND_BODY } from "@/lib/markdown-not-found";
import type { BlogStory } from "@/storyblok/blog-listings-utils";

const DRAFT_COOKIE_NAME = "__prerender_bypass";
const ARTICLE_NOT_FOUND_PATH = "/article-not-found";
const MARKDOWN_NOT_FOUND_PATH = "/markdown/not-found";

type CdnStory = {
  content?: { component?: string };
  first_published_at?: string | null;
  published_at?: string | null;
};

const toBlogStory = (slug: string, story: CdnStory): BlogStory => {
  return {
    id: 0,
    name: slug,
    slug,
    full_slug: `blog/${slug}`,
    content: { component: story.content?.component },
    first_published_at: story.first_published_at,
    published_at: story.published_at,
  };
};

const loadPublishedStory = async (
  slug: string,
): Promise<CdnStory | null | undefined> => {
  return loadStoryByPath(`blog/${slug}`);
};

const loadStoryByPath = async (
  slug: string,
): Promise<CdnStory | null | undefined> => {
  const token = process.env.STORYBLOK_ACCESS_TOKEN;
  if (!token) {
    return undefined;
  }

  const url = new URL(
    `https://api.storyblok.com/v2/cdn/stories/${slug
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`,
  );
  url.searchParams.set("token", token);
  url.searchParams.set("version", "published");

  try {
    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      return undefined;
    }

    const body = (await response.json()) as { story?: CdnStory };
    return body.story ?? null;
  } catch {
    return undefined;
  }
};

const withVary = (response: NextResponse): NextResponse => {
  appendAcceptVary(response.headers);
  return response;
};

const NOT_FOUND_FETCH_HEADERS = [
  "accept",
  "rsc",
  "next-router-state-tree",
  "next-router-prefetch",
  "next-router-segment-prefetch",
  "next-url",
] as const;

const rewriteNotFound = async (request: NextRequest): Promise<NextResponse> => {
  const url = new URL(ARTICLE_NOT_FOUND_PATH, request.url);
  const headers = new Headers();

  for (const name of NOT_FOUND_FETCH_HEADERS) {
    const value = request.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }

  try {
    const upstream = await fetch(url, {
      headers,
      redirect: "manual",
    });
    const responseHeaders = new Headers(upstream.headers);
    responseHeaders.set("x-robots-tag", "noindex");
    responseHeaders.delete("content-encoding");
    responseHeaders.delete("content-length");
    responseHeaders.delete("transfer-encoding");
    appendAcceptVary(responseHeaders);

    return new NextResponse(upstream.body, {
      status: 404,
      headers: responseHeaders,
    });
  } catch {
    return new NextResponse("Page not found", {
      status: 404,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=0, must-revalidate",
        "x-robots-tag": "noindex",
        vary: "Accept, Accept-Encoding",
      },
    });
  }
};

const markdownNotFound = (): NextResponse => {
  return new NextResponse(MARKDOWN_NOT_FOUND_BODY, {
    status: 404,
    headers: {
      "content-type": MARKDOWN_CONTENT_TYPE,
      "cache-control": "public, max-age=0, must-revalidate",
      "x-robots-tag": "noindex",
      vary: "Accept, Accept-Encoding",
    },
  });
};

const rewriteMarkdown = (
  request: NextRequest,
  pathname: string,
): NextResponse => {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";
  return withVary(NextResponse.rewrite(url));
};

const HOP_BY_HOP_HEADERS = [
  "connection",
  "content-encoding",
  "content-length",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailers",
  "transfer-encoding",
  "upgrade",
] as const;

const finalizeNegotiatedHtml = async (
  request: NextRequest,
): Promise<NextResponse> => {
  const pathname = request.nextUrl.pathname;
  if (
    isInternalHtmlVaryPass(request.headers) ||
    !isNegotiatedHtmlPath(pathname)
  ) {
    return withVary(NextResponse.next());
  }

  const headers = new Headers(request.headers);
  headers.set(INTERNAL_HTML_VARY_HEADER, "1");
  headers.delete("content-length");

  const method = request.method.toUpperCase();
  const shouldForwardBody = method !== "GET" && method !== "HEAD";

  try {
    const upstream = await fetch(request.url, {
      method,
      headers,
      redirect: "manual",
      ...(shouldForwardBody
        ? {
            body: request.body,
            duplex: "half",
          }
        : {}),
    } as RequestInit);
    const responseHeaders = new Headers(upstream.headers);
    for (const name of HOP_BY_HOP_HEADERS) {
      responseHeaders.delete(name);
    }
    appendAcceptVary(responseHeaders);

    return new NextResponse(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders,
    });
  } catch {
    return withVary(NextResponse.next());
  }
};

const isStaticAssetPath = (pathname: string): boolean => {
  return (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/api/") ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  );
};

const isKnownHtmlPath = (pathname: string): boolean => {
  return (
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/projects" ||
    pathname === "/contact" ||
    pathname === "/blog" ||
    pathname.startsWith("/blog/") ||
    pathname.startsWith("/legal/") ||
    pathname.startsWith("/components/") ||
    pathname === "/llms.txt" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/opengraph-image" ||
    pathname === "/twitter-image" ||
    pathname === "/icon" ||
    pathname === "/apple-icon" ||
    pathname === "/article-not-found" ||
    pathname.endsWith("/opengraph-image") ||
    pathname.endsWith("/twitter-image") ||
    pathname.startsWith("/site/") ||
    pathname.startsWith("/markdown/") ||
    pathname.startsWith("/og/")
  );
};

export const proxy = async (request: NextRequest) => {
  const pathname = request.nextUrl.pathname;
  const wantsMarkdown = prefersMarkdown(request.headers.get("accept"));

  if (request.cookies.has(DRAFT_COOKIE_NAME)) {
    return finalizeNegotiatedHtml(request);
  }

  const route = getArticleRoute(pathname);
  if (route) {
    const story = await loadPublishedStory(route.slug);
    const action = resolveArticleProxyAction({
      pathname,
      today: new Date().toISOString().slice(0, 10),
      story:
        story === undefined
          ? undefined
          : story
            ? toBlogStory(route.slug, story)
            : null,
    });

    if (action === "block") {
      return wantsMarkdown
        ? rewriteMarkdown(request, MARKDOWN_NOT_FOUND_PATH)
        : await rewriteNotFound(request);
    }

    if (
      (route.kind === "alias" &&
        route.alias === "markdown" &&
        pathname.endsWith(".md")) ||
      (wantsMarkdown && (route.kind === "canonical" || route.kind === "alias"))
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/blog/${route.category}/${route.slug}/markdown`;
      return withVary(NextResponse.rewrite(url));
    }

    return finalizeNegotiatedHtml(request);
  }

  if (wantsMarkdown) {
    if (pathname === "/") {
      return rewriteMarkdown(request, "/markdown/home");
    }

    if (pathname === "/about") {
      return rewriteMarkdown(request, "/markdown/about");
    }

    if (pathname === "/projects") {
      return rewriteMarkdown(request, "/markdown/projects");
    }

    if (pathname === "/contact") {
      return rewriteMarkdown(request, "/markdown/contact");
    }

    if (pathname === "/blog") {
      return rewriteMarkdown(request, "/markdown/blog");
    }
  }

  if (!isKnownHtmlPath(pathname) && !isStaticAssetPath(pathname)) {
    const slug = pathname.replace(/^\/+|\/+$/g, "");
    const story = slug ? await loadStoryByPath(slug) : null;
    if (story === null) {
      return wantsMarkdown
        ? markdownNotFound()
        : await rewriteNotFound(request);
    }
  }

  return finalizeNegotiatedHtml(request);
};

export const config = {
  matcher: [
    "/",
    "/about",
    "/projects",
    "/contact",
    "/blog/:slug",
    "/blog/:category/:slug",
    "/blog/:category/:slug/markdown",
    "/blog/:category/:slug/opengraph-image",
    "/blog/:category/:slug/twitter-image",
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
