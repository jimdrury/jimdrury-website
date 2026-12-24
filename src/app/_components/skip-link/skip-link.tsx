import type { FC } from "react";

export const SkipLink: FC = () => {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[8px] focus:bg-[var(--action-primary)] focus:px-4 focus:py-2 focus:font-[family-name:var(--font-instrument)] focus:text-sm focus:font-bold focus:text-black focus-visible:focus-ring"
    >
      Skip to main content
    </a>
  );
};
