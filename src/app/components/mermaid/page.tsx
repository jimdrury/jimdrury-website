import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { FC } from "react";

import { MermaidShowcase } from "./_components/mermaid-showcase/mermaid-showcase";

export const metadata: Metadata = {
  title: "Mermaid diagram",
  description:
    "Zoomable, pannable Mermaid diagrams with map-style controls, used by the Storyblok mermaid blok.",
  robots: {
    index: false,
    follow: false,
  },
};

const Page: FC<PageProps<"/components/mermaid">> = () => {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main id="main">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Mermaid diagram",
          url: "https://www.jimdrury.co.uk/components/mermaid",
        })}
      </script>
      <MermaidShowcase />
    </main>
  );
};

export default Page;
