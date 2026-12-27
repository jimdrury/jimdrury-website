import "server-only";

import { draftMode } from "next/headers";
import type { FC } from "react";
import { FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";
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
import type { IconReference } from "@/lib/icon-ref";
import {
  CONTACT_PAGE_FIND_COPY,
  CONTACT_PAGE_FIND_HEADING,
  CONTACT_PAGE_INTRO,
  CONTACT_PAGE_TITLE,
  CONTACT_PAGE_TOPICS,
  CONTACT_PAGE_TOPICS_HEADING,
} from "@/lib/site";
import { StoryblokUnavailableError } from "@/lib/storyblok-errors";
import type { StoryData } from "@/storyblok/lib";

const CONTACT_LINKS: ReadonlyArray<{
  href: string;
  label: string;
  Icon: IconReference;
}> = [
  {
    href: "https://github.com/jimdrury",
    label: "GitHub",
    Icon: SiGithub,
  },
  {
    href: "https://www.linkedin.com/in/jimdrury",
    label: "LinkedIn",
    Icon: FaLinkedinIn,
  },
  {
    href: "https://x.com/jim_drury",
    label: "Twitter",
    Icon: SiX,
  },
  {
    href: "https://www.youtube.com/@jim_drury",
    label: "YouTube",
    Icon: FaYoutube,
  },
];

const fetchContactStory = async (): Promise<StoryData | null> => {
  const { isEnabled } = await draftMode();

  try {
    return await fetchStoryBySlug({
      slug: "contact",
      version: isEnabled ? "draft" : "published",
    });
  } catch (error) {
    if (error instanceof StoryblokUnavailableError) {
      return null;
    }

    throw error;
  }
};

export const ContactPage: FC = async () => {
  const story = await fetchContactStory();
  const pageHeader = findPageHeaderBlok(story);
  const header =
    hasRenderablePageHeader(pageHeader) && story ? (
      await PageHeaderBlok({
        blok: pageHeader,
        pathname: "/contact",
        story,
      })
    ) : (
      <PageHeader
        variant="indigoCopper"
        eyebrow="CONTACT"
        title={CONTACT_PAGE_TITLE}
      />
    );

  return (
    <main id="main">
      {header}
      <section className="w-full bg-[var(--bg-deep)] py-12">
        <div className={`${HERO_CONTENT_INNER_CLASS} flex flex-col gap-10`}>
          <Typography size="lg">{CONTACT_PAGE_INTRO}</Typography>
          <div className="flex flex-col gap-4">
            <Typography asChild size="2xl">
              <h2>{CONTACT_PAGE_TOPICS_HEADING}</h2>
            </Typography>
            <ul className="flex list-disc flex-col gap-2 pl-5">
              {CONTACT_PAGE_TOPICS.map((topic) => (
                <li key={topic}>
                  <Typography size="lg">{topic}</Typography>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <Typography asChild size="2xl">
              <h2>{CONTACT_PAGE_FIND_HEADING}</h2>
            </Typography>
            <Typography size="lg">{CONTACT_PAGE_FIND_COPY}</Typography>
            <ul className="flex flex-col gap-4">
              {CONTACT_LINKS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-3 text-[var(--text-primary)] hover:text-[var(--text-accent-aa)] focus-visible:focus-ring-sm"
                  >
                    <Icon className="size-5" aria-hidden />
                    <Typography asChild size="lg">
                      <span>{label}</span>
                    </Typography>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};
