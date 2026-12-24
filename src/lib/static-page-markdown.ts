import {
  CONTACT_PAGE_DESCRIPTION,
  CONTACT_PAGE_TITLE,
  PROJECTS_PAGE_DESCRIPTION,
  PROJECTS_PAGE_TITLE,
  SITE_ORIGIN,
} from "@/lib/site";

const FLAGSHIP_GITHUB = "https://github.com/jimdrury/jimdrury-component-schema";
const FLAGSHIP_NPM =
  "https://www.npmjs.com/package/@jimdrury/storyblok-component-schema";
const FLAGSHIP_DOCS =
  "https://github.com/jimdrury/jimdrury-component-schema/tree/main/docs";

export const renderProjectsMarkdown = (): string => {
  return [
    `# ${PROJECTS_PAGE_TITLE}`,
    "",
    PROJECTS_PAGE_DESCRIPTION,
    "",
    "## @jimdrury/storyblok-component-schema",
    "",
    "Designed to create an agent native source control backed infrastructure as code way of managing Storyblok components - with excellent human readability",
    "",
    "Terraform-style TypeScript DSL for managing Storyblok components as code. The public GitHub repository is TypeScript and MIT licensed. The repository package.json lists version 0.7.3.",
    "",
    "The repository is a Turborepo with packages/storyblok-component-schema (library and CLI) and docs/ (Fumadocs at /docs/storyblok-component-schema). The DSL exports contentType, text, and richtext. Configure a project with .component-schema.yaml, then run npx storyblok-component-schema plan and npx storyblok-component-schema apply.",
    "",
    `- GitHub: ${FLAGSHIP_GITHUB}`,
    `- npm: ${FLAGSHIP_NPM}`,
    `- Docs: ${FLAGSHIP_DOCS}`,
    "",
    "## Other repositories",
    "",
    "- [virginmediao2-storyblok-sdk](https://github.com/jimdrury/virginmediao2-storyblok-sdk): A modern TypeScript SDK for Storyblok CMS with Next.js compatibility.",
    "- [ng-storyblok](https://github.com/jimdrury/ng-storyblok): Angular support for the Storyblok API",
    "",
  ].join("\n");
};

export const renderContactMarkdown = (): string => {
  return [
    `# ${CONTACT_PAGE_TITLE}`,
    "",
    CONTACT_PAGE_DESCRIPTION,
    "",
    `- GitHub: https://github.com/jimdrury`,
    `- LinkedIn: https://www.linkedin.com/in/jimdrury`,
    `- Twitter: https://x.com/jim_drury`,
    `- YouTube: https://www.youtube.com/@jim_drury`,
    "",
  ].join("\n");
};

export const renderPostListMarkdown = (
  heading: string,
  posts: ReadonlyArray<{ title: string; path: string }>,
): string => {
  if (posts.length === 0) {
    return "";
  }

  return [
    `## ${heading}`,
    "",
    ...posts.map((post) => `- [${post.title}](${SITE_ORIGIN}${post.path})`),
    "",
  ].join("\n");
};

export const renderBlogIndexMarkdown = (
  posts: ReadonlyArray<{ title: string; path: string }>,
): string => {
  const lines = [
    "# Blog",
    "",
    "Stories, insights, and experiments on Next.js, TypeScript, and AI coding agents from Jim Drury.",
    "",
  ];

  for (const post of posts) {
    lines.push(`- [${post.title}](${SITE_ORIGIN}${post.path})`);
  }

  lines.push("");
  return lines.join("\n");
};
