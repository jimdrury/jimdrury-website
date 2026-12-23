import Link from "next/link";
import type { FC } from "react";
import type { BlogCategoryLink } from "@/lib/blog";
import { cn } from "@/lib/utils";

export interface BlogFiltersProps {
  categories: BlogCategoryLink[];
  total: number;
  activeSlug?: string;
}

export const BlogFilters: FC<BlogFiltersProps> = ({
  categories,
  total,
  activeSlug,
}) => {
  const pills = [
    { slug: "", label: `All · ${total}`, href: "/blog" },
    ...categories.map((category) => ({
      slug: category.slug,
      label: category.label,
      href: category.href,
    })),
  ];

  return (
    <nav aria-label="Blog categories" className="flex flex-wrap gap-2.5 pt-1.5">
      {pills.map((pill) => {
        const active = (activeSlug ?? "") === pill.slug;
        return (
          <Link
            key={pill.href}
            href={pill.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full px-4 py-2 font-[family-name:var(--font-instrument)] text-[14px] font-medium focus-visible:focus-ring-sm",
              active
                ? "bg-[var(--action-primary)] text-black"
                : "bg-[var(--bg-deep)] text-[var(--text-secondary)] outline outline-1 outline-[var(--border-subtle)] hover:text-[var(--text-primary)]",
            )}
          >
            {pill.label}
          </Link>
        );
      })}
    </nav>
  );
};
