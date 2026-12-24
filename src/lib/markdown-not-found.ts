import { SITE_ORIGIN } from "@/lib/site";

export const MARKDOWN_NOT_FOUND_BODY = [
  "# Not found",
  "",
  "The requested page does not exist.",
  "",
  `- Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
  `- llms.txt: ${SITE_ORIGIN}/llms.txt`,
  `- Blog: ${SITE_ORIGIN}/blog`,
  "",
].join("\n");
