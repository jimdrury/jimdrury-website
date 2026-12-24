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
  `- [Sitemap index](${SITE_ORIGIN}/sitemap.xml)`,
  `- [Blog sitemap](${SITE_ORIGIN}/blog/sitemap.xml)`,
  `- [Blog index](${SITE_ORIGIN}/blog)`,
  `- [About](${SITE_ORIGIN}/about)`,
  `- [Projects](${SITE_ORIGIN}/projects)`,
  `- [Contact](${SITE_ORIGIN}/contact)`,
  `- [RSS](${SITE_ORIGIN}/blog/rss.xml)`,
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

const GET = async () => {
  return new Response(LLMSTXT_CONTENT, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
};

export { GET };
