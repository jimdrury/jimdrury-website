import "server-only";

import { draftMode } from "next/headers";
import type { FC } from "react";
import { fetchStoryBySlug } from "@/app/[...slug]/_helpers/story";
import { PageHeaderBlok } from "@/bloks/PageHeaderBlok";
import "@/storyblok/renderer";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { PageHeader } from "@/components/page-header";
import { Typography } from "@/components/typography";
import {
  findPageHeaderBlok,
  hasRenderablePageHeader,
} from "@/lib/find-page-header-blok";
import { PROJECTS_PAGE_DESCRIPTION, PROJECTS_PAGE_TITLE } from "@/lib/site";
import { StoryblokUnavailableError } from "@/lib/storyblok-errors";
import type { StoryData } from "@/storyblok/lib";

const FLAGSHIP_GITHUB = "https://github.com/jimdrury/jimdrury-component-schema";
const FLAGSHIP_NPM =
  "https://www.npmjs.com/package/@jimdrury/storyblok-component-schema";
const FLAGSHIP_DOCS =
  "https://github.com/jimdrury/jimdrury-component-schema/tree/main/docs";

const SECONDARY_PROJECTS = [
  {
    name: "virginmediao2-storyblok-sdk",
    href: "https://github.com/jimdrury/virginmediao2-storyblok-sdk",
    description:
      "A modern TypeScript SDK for Storyblok CMS with Next.js compatibility.",
  },
  {
    name: "ng-storyblok",
    href: "https://github.com/jimdrury/ng-storyblok",
    description: "Angular support for the Storyblok API",
  },
] as const;

const fetchProjectsStory = async (): Promise<StoryData | null> => {
  const { isEnabled } = await draftMode();

  try {
    return await fetchStoryBySlug({
      slug: "projects",
      version: isEnabled ? "draft" : "published",
    });
  } catch (error) {
    if (error instanceof StoryblokUnavailableError) {
      return null;
    }

    throw error;
  }
};

export const ProjectsPage: FC = async () => {
  const story = await fetchProjectsStory();
  const pageHeader = findPageHeaderBlok(story);
  const header =
    hasRenderablePageHeader(pageHeader) && story ? (
      await PageHeaderBlok({
        blok: pageHeader,
        pathname: "/projects",
        story,
      })
    ) : (
      <PageHeader
        variant="tealAmber"
        eyebrow="PROJECTS"
        title={PROJECTS_PAGE_TITLE}
        subtitle={PROJECTS_PAGE_DESCRIPTION}
      />
    );

  return (
    <main id="main">
      {header}
      <section className="w-full bg-[var(--bg-deep)] py-12">
        <div className={`flex flex-col gap-12 ${HERO_CONTENT_INNER_CLASS}`}>
          <article className="flex flex-col gap-4">
            <Typography asChild size="3xl">
              <h2>@jimdrury/storyblok-component-schema</h2>
            </Typography>
            <Typography asChild size="lg">
              <p>
                Designed to create an agent native source control backed
                infrastructure as code way of managing Storyblok components -
                with excellent human readability
              </p>
            </Typography>
            <Typography asChild>
              <p>
                Terraform-style TypeScript DSL for managing Storyblok components
                as code. The public GitHub repository is TypeScript and MIT
                licensed. The repository package.json lists version 0.7.3.
              </p>
            </Typography>
            <Typography asChild>
              <p>
                The repository is a Turborepo with
                packages/storyblok-component-schema (library and CLI) and docs/
                (Fumadocs at /docs/storyblok-component-schema). The DSL exports
                contentType, text, and richtext. Configure a project with
                .component-schema.yaml, then run npx storyblok-component-schema
                plan and npx storyblok-component-schema apply.
              </p>
            </Typography>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href={FLAGSHIP_GITHUB}
                  className="text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
                >
                  GitHub: jimdrury/jimdrury-component-schema
                </a>
              </li>
              <li>
                <a
                  href={FLAGSHIP_NPM}
                  className="text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
                >
                  npm: @jimdrury/storyblok-component-schema
                </a>
              </li>
              <li>
                <a
                  href={FLAGSHIP_DOCS}
                  className="text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
                >
                  Docs: docs/ in the GitHub repository
                </a>
              </li>
            </ul>
          </article>
          <section className="flex flex-col gap-6">
            <Typography asChild size="2xl">
              <h2>Other repositories</h2>
            </Typography>
            <ul className="flex flex-col gap-6">
              {SECONDARY_PROJECTS.map((project) => (
                <li key={project.href} className="flex flex-col gap-2">
                  <Typography asChild size="xl">
                    <h3>
                      <a
                        href={project.href}
                        className="text-[var(--text-headline)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
                      >
                        {project.name}
                      </a>
                    </h3>
                  </Typography>
                  <Typography asChild>
                    <p>{project.description}</p>
                  </Typography>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
};
