import type { Metadata } from "next";
import type { FC } from "react";
import {
  buildProjectsPageJsonLd,
  buildStaticPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { ProjectsPage } from "./_components/projects-page/projects-page";

export const metadata: Metadata = buildStaticPageMetadata({
  story: { name: "Projects", content: { component: "page" } },
  slug: "projects",
});

const Page: FC<PageProps<"/projects">> = () => {
  return (
    <>
      <script type="application/ld+json">
        {serializeJsonLd(buildProjectsPageJsonLd())}
      </script>
      <ProjectsPage />
    </>
  );
};

export default Page;
