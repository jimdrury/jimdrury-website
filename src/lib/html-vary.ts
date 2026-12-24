export const INTERNAL_HTML_VARY_HEADER = "x-internal-html-vary";

const NEGOTIATED_HTML_PATHS = new Set([
  "/",
  "/about",
  "/projects",
  "/contact",
  "/blog",
]);

const BLOG_POST_PATH = /^\/blog\/[^/]+\/[^/]+$/;

export const isNegotiatedHtmlPath = (pathname: string): boolean => {
  if (NEGOTIATED_HTML_PATHS.has(pathname)) {
    return true;
  }

  if (
    pathname.endsWith("/markdown") ||
    pathname.endsWith("/opengraph-image") ||
    pathname.endsWith("/twitter-image")
  ) {
    return false;
  }

  if (
    pathname.startsWith("/blog/page/") ||
    /^\/blog\/[^/]+\/page\/\d+$/.test(pathname)
  ) {
    return false;
  }

  return BLOG_POST_PATH.test(pathname);
};

export const isInternalHtmlVaryPass = (headers: Headers): boolean => {
  return headers.get(INTERNAL_HTML_VARY_HEADER) === "1";
};
