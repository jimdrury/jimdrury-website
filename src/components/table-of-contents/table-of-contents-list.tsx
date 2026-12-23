"use client";

import type { FC } from "react";
import { useEffect, useState } from "react";
import { Link } from "@/components/link";
import { cn } from "@/lib/utils";
import type { TocHeading } from "@/storyblok/table-of-contents";

export interface TableOfContentsListProps {
  headings: TocHeading[];
}

const formatTocIndex = (index: number): string => {
  return String(index + 1).padStart(2, "0");
};

const getActiveHeadingId = (headings: TocHeading[]): string | undefined => {
  const offset = 96;
  let activeId = headings[0]?.id;

  for (const heading of headings) {
    const element = document.getElementById(heading.id);
    if (!element) {
      continue;
    }

    if (element.getBoundingClientRect().top - offset <= 0) {
      activeId = heading.id;
    }
  }

  return activeId;
};

export const TableOfContentsList: FC<TableOfContentsListProps> = ({
  headings,
}) => {
  const [activeId, setActiveId] = useState<string | undefined>(headings[0]?.id);

  useEffect(() => {
    const updateActiveHeading = () => {
      setActiveId(getActiveHeadingId(headings));
    };

    updateActiveHeading();
    window.addEventListener("scroll", updateActiveHeading, { passive: true });
    window.addEventListener("resize", updateActiveHeading);

    return () => {
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
    };
  }, [headings]);

  return (
    <nav aria-label="Table of contents">
      <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {headings.map((heading, index) => {
          const isActive = heading.id === activeId;

          return (
            <li key={heading.id}>
              <Link
                href={`#${heading.id}`}
                variant="subtle"
                aria-current={isActive ? "location" : undefined}
                className="flex items-start gap-3 py-3.5 font-normal no-underline hover:text-[var(--text-primary)]"
              >
                <span
                  className={cn(
                    "shrink-0 font-[family-name:var(--font-jetbrains)] text-[14px] font-bold leading-[18px]",
                    isActive
                      ? "text-[var(--text-headline)]"
                      : "text-[var(--border-info)]",
                  )}
                >
                  {formatTocIndex(index)}
                </span>
                <span
                  className={cn(
                    "min-w-0 font-[family-name:var(--font-instrument)] text-[15px] leading-[1.35]",
                    isActive
                      ? "font-semibold text-[var(--text-primary)]"
                      : "font-normal text-[var(--text-secondary)]",
                  )}
                >
                  {heading.text}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
