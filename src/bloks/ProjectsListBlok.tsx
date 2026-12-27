import "server-only";
import type { FC } from "react";
import { Typography } from "@/components/typography";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type ProjectsListBlokData = SbBlokData & {
  heading?: string;
  items?: SbBlokData[];
};

type ProjectsListBlokProps = StoryRenderProps & {
  blok: ProjectsListBlokData;
};

export const ProjectsListBlok: FC<ProjectsListBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  const items = blok.items ?? [];
  if (items.length === 0) {
    return null;
  }

  const featured = items.filter((item) => item.featured === true);
  const rest = items.filter((item) => item.featured !== true);
  const heading = blok.heading?.trim();

  return (
    <div {...storyblokEditable(blok)} className="flex flex-col gap-12">
      {featured.map((item) => (
        <BlokRenderer
          blok={item}
          key={item._uid}
          pathname={pathname}
          story={story}
        />
      ))}
      {rest.length > 0 ? (
        <section className="flex flex-col gap-6">
          <Typography asChild size="2xl">
            <h2>{heading || "Other repositories"}</h2>
          </Typography>
          <ul className="flex flex-col gap-6">
            {rest.map((item) => (
              <BlokRenderer
                blok={item}
                key={item._uid}
                pathname={pathname}
                story={story}
              />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
};
