import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { FC } from "react";

import { TypographyScaleShowcase } from "./_components/typography-scale-showcase/typography-scale-showcase";

export const metadata: Metadata = {
  title: "Typography",
  description:
    "Typography scale: single component with size axis (Instrument Sans / Bricolage Grotesque).",
  robots: {
    index: false,
    follow: false,
  },
};

const Page: FC<PageProps<"/components/typography">> = () => {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main id="main" className="mx-auto max-w-none px-4 py-16 pb-24">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Typography",
          url: "https://www.jimdrury.co.uk/components/typography",
        })}
      </script>
      <TypographyScaleShowcase />
    </main>
  );
};

export default Page;
