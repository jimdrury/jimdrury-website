import "server-only";
import type { FC } from "react";
import { Typography } from "@/components/typography";
import { getSafeHref } from "@/lib/assert-safe-href";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type ProjectItemBlokData = SbBlokData & {
  name?: string;
  summary?: string;
  details?: string;
  github_url?: string;
  npm_url?: string;
  docs_url?: string;
  github_label?: string;
  npm_label?: string;
  docs_label?: string;
  featured?: boolean;
};

type ProjectItemBlokProps = StoryRenderProps & {
  blok: ProjectItemBlokData;
};

const splitParagraphs = (value: string | undefined): string[] => {
  return (value ?? "")
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
};

export const ProjectItemBlok: FC<ProjectItemBlokProps> = ({ blok }) => {
  const name = blok.name?.trim();
  if (!name) {
    return null;
  }

  const githubUrl = getSafeHref(blok.github_url);
  const npmUrl = getSafeHref(blok.npm_url);
  const docsUrl = getSafeHref(blok.docs_url);
  const featured = blok.featured === true;
  const paragraphs = [
    blok.summary?.trim(),
    ...splitParagraphs(blok.details),
  ].filter((part): part is string => Boolean(part));

  if (!featured) {
    return (
      <li {...storyblokEditable(blok)} className="flex flex-col gap-2">
        <Typography asChild size="xl">
          <h3>
            {githubUrl ? (
              <a
                href={githubUrl}
                className="text-[var(--text-headline)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
              >
                {name}
              </a>
            ) : (
              name
            )}
          </h3>
        </Typography>
        {blok.summary ? (
          <Typography asChild>
            <p>{blok.summary}</p>
          </Typography>
        ) : null}
      </li>
    );
  }

  return (
    <article {...storyblokEditable(blok)} className="flex flex-col gap-4">
      <Typography asChild size="3xl">
        <h2>{name}</h2>
      </Typography>
      {paragraphs.map((paragraph) => (
        <Typography
          asChild
          key={paragraph}
          size={paragraph === blok.summary ? "lg" : undefined}
        >
          <p>{paragraph}</p>
        </Typography>
      ))}
      <ul className="flex flex-col gap-2">
        {githubUrl ? (
          <li>
            <a
              href={githubUrl}
              className="text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
            >
              {blok.github_label?.trim() || `GitHub: ${name}`}
            </a>
          </li>
        ) : null}
        {npmUrl ? (
          <li>
            <a
              href={npmUrl}
              className="text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
            >
              {blok.npm_label?.trim() || "npm"}
            </a>
          </li>
        ) : null}
        {docsUrl ? (
          <li>
            <a
              href={docsUrl}
              className="text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
            >
              {blok.docs_label?.trim() || "Docs"}
            </a>
          </li>
        ) : null}
      </ul>
    </article>
  );
};
