import type { Metadata } from "next";
import type { FC } from "react";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
  },
};

const NotFound: FC = () => {
  return <NotFoundContent />;
};

export default NotFound;
