import { withMicrofrontends } from "@vercel/microfrontends/next/config";
import type { NextConfig } from "next";
import { buildContentSecurityPolicy } from "./src/lib/content-security-policy";
import { getStoryblokDraftEnableRedirects } from "./src/lib/storyblok-preview-redirects";

const contentSecurityPolicy = buildContentSecurityPolicy({
  isDevelopment: process.env.NODE_ENV === "development",
});

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: false,
  cacheLife: {
    ultraLong: {
      stale: 60 * 60 * 24,
      revalidate: 60 * 60 * 24 * 30,
      expire: 60 * 60 * 24 * 365 * 5,
    },
  },
  productionBrowserSourceMaps: false,
  experimental: {
    serverComponentsHmrCache: false,
  },
  async headers() {
    const contentSecurityPolicyHeader = {
      key: "Content-Security-Policy",
      value: contentSecurityPolicy,
    };
    const varyHeader = {
      key: "Vary",
      value:
        "Accept, Accept-Encoding, rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch",
    };
    const portraitCacheHeader = {
      key: "Cache-Control",
      value: "public, max-age=31536000, immutable",
    };

    return [
      {
        source: "/",
        headers: [contentSecurityPolicyHeader, varyHeader],
      },
      {
        source: "/jim-portrait.jpg",
        headers: [contentSecurityPolicyHeader, portraitCacheHeader],
      },
      {
        source: "/:path*",
        headers: [contentSecurityPolicyHeader, varyHeader],
      },
    ];
  },
  async redirects() {
    return [
      ...getStoryblokDraftEnableRedirects(),
      {
        source: "/home",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/blog/next-js",
        destination: "/blog/nextjs",
        statusCode: 308,
      },
      {
        source: "/blog/next-js/:path*",
        destination: "/blog/nextjs/:path*",
        statusCode: 308,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/blog/:slug",
          has: [{ type: "query", key: "_storyblok" }],
          destination: "/blog/_/:slug",
        },
        {
          source: "/blog",
          has: [{ type: "query", key: "page", value: "(?<page>\\d+)" }],
          destination: "/blog/page/:page",
        },
        {
          source: "/blog/:category/:slug.md",
          destination: "/blog/:category/:slug/markdown",
        },
        {
          source: "/feed.xml",
          destination: "/blog/rss.xml",
        },
        {
          source: "/rss.xml",
          destination: "/blog/rss.xml",
        },
      ],
    };
  },
  images: {
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "a.storyblok.com",
      },
    ],
  },
};

export default withMicrofrontends(nextConfig);
