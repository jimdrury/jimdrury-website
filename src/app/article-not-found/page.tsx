import type { Metadata } from "next";
import type { FC } from "react";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

const Page: FC<PageProps<"/article-not-found">> = () => {
  return <NotFoundContent />;
};

export default Page;
