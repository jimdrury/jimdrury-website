import type { Metadata } from "next";
import type { FC } from "react";
import {
  buildContactPageJsonLd,
  buildStaticPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { ContactPage } from "./_components/contact-page/contact-page";

export const metadata: Metadata = buildStaticPageMetadata({
  story: { name: "Contact", content: { component: "page" } },
  slug: "contact",
});

const Page: FC<PageProps<"/contact">> = () => {
  return (
    <>
      <script type="application/ld+json">
        {serializeJsonLd(buildContactPageJsonLd())}
      </script>
      <ContactPage />
    </>
  );
};

export default Page;
