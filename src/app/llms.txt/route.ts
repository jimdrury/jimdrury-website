import "server-only";

import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";

const LLMSTXT_CONTENT = [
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
  `- Sitemap index: ${SITE_ORIGIN}/sitemap.xml`,
  `- Blog sitemap: ${SITE_ORIGIN}/blog/sitemap.xml`,
  `- Blog index: ${SITE_ORIGIN}/blog`,
  `- Projects: ${SITE_ORIGIN}/projects`,
  `- Contact: ${SITE_ORIGIN}/contact`,
  `- RSS: ${SITE_ORIGIN}/blog/rss.xml`,
  "",
  "## Structured sources",
  `- robots.txt: ${SITE_ORIGIN}/robots.txt`,
  "",
  "## Markdown article format",
  `- Preferred: ${SITE_ORIGIN}/blog/<category>/<slug>.md`,
  `- Homepage: Accept: text/markdown on ${SITE_ORIGIN}/`,
  `- About: Accept: text/markdown on ${SITE_ORIGIN}/about`,
  `- Projects: Accept: text/markdown on ${SITE_ORIGIN}/projects`,
  `- Contact: Accept: text/markdown on ${SITE_ORIGIN}/contact`,
  `- Blog: Accept: text/markdown on ${SITE_ORIGIN}/blog`,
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
  "- https://www.linkedin.com/in/jimdrury",
  "- Twitter: https://x.com/jim_drury",
  "- https://github.com/jimdrury",
  "",
].join("\n");

const GET = async () => {
  return new Response(LLMSTXT_CONTENT, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
};

export { GET };
