import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { FC } from "react";

import { AuroraVariantsShowcase } from "./_components/aurora-variants-showcase/aurora-variants-showcase";
import { shouldHideAuroraVariantsPreview } from "./_helpers/preview-visibility";

export const metadata: Metadata = {
  title: "Aurora header variants",
  description:
    "Preview-only comparison of page-header aurora treatments. Not for indexing.",
  robots: {
    index: false,
    follow: false,
  },
};

const Page: FC<PageProps<"/components/aurora-variants">> = () => {
  if (shouldHideAuroraVariantsPreview()) {
    notFound();
  }

  return (
    <main id="main">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Aurora header variants",
          url: "https://www.jimdrury.co.uk/components/aurora-variants",
        })}
      </script>
      <AuroraVariantsShowcase />
    </main>
  );
};

export default Page;
