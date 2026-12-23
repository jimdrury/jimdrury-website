import type { FC } from "react";
import type { BlogStory } from "@/storyblok/blog-listings-utils";
import {
  getTableOfContentsHeadings,
  type TocHeadingLevel,
} from "@/storyblok/table-of-contents";
import { TableOfContentsList } from "./table-of-contents-list";

export interface TableOfContentsProps {
  maxHeadingLevel?: TocHeadingLevel;
  story: BlogStory | null;
}

const headingDepthOrder: TocHeadingLevel[] = ["h2", "h3", "h4"];

const formatSectionCount = (count: number): string => {
  return `${count} ${count === 1 ? "section" : "sections"}`;
};

export const TableOfContents: FC<TableOfContentsProps> = ({
  maxHeadingLevel = "h2",
  story,
}) => {
  const allHeadings = getTableOfContentsHeadings(story);

  const maxIndex = headingDepthOrder.indexOf(maxHeadingLevel);
  const allowedLevels = new Set(headingDepthOrder.slice(0, maxIndex + 1));
  const headings = allHeadings.filter((heading) =>
    allowedLevels.has(heading.level),
  );

  if (headings.length === 0) {
    return null;
  }

  return (
    <section>
      <details className="group rounded-[8px] bg-[var(--border-subtle)] p-px lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[7px] bg-[var(--bg-card)] px-[18px] py-3 [&::-webkit-details-marker]:hidden">
          <span className="font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold text-[var(--text-secondary)]">
            ON THIS PAGE · {formatSectionCount(headings.length)}
          </span>
          <span
            aria-hidden
            className="font-[family-name:var(--font-instrument)] text-[16px] font-bold text-[var(--action-primary)] transition-transform group-open:rotate-180"
          >
            ▾
          </span>
        </summary>
        <div className="rounded-b-[7px] bg-[var(--bg-card)] px-[18px] pb-2">
          <TableOfContentsList headings={headings} />
        </div>
      </details>
      <div className="hidden lg:block">
        <h2 className="mb-4 font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold uppercase leading-[18px] tracking-[1.4px] text-[var(--text-accent-aa)]">
          ON THIS PAGE
        </h2>
        <TableOfContentsList headings={headings} />
      </div>
    </section>
  );
};
