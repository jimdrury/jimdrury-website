import Link from "next/link";
import type { FC } from "react";
import { BlogCard } from "@/components/blog-card";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import type { SimilarArticleItem } from "@/lib/similar-articles";
import { cn } from "@/lib/utils";

export interface SimilarArticlesProps {
  items: SimilarArticleItem[];
  className?: string;
  totalPosts?: number;
}

export const SimilarArticles: FC<SimilarArticlesProps> = ({
  items,
  className,
  totalPosts,
}) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className={cn("w-full bg-[var(--bg-deep)] py-14", className)}
      aria-label="Similar articles"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      <div className={cn("flex flex-col gap-8", HERO_CONTENT_INNER_CLASS)}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold tracking-[1.4px] text-[var(--text-accent-aa)]">
              KEEP READING
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-bricolage)] text-[28px] font-extrabold text-[var(--text-primary)] md:text-[34px]">
              Similar posts
            </h2>
          </div>
          <Link
            href="/blog"
            className="font-[family-name:var(--font-instrument)] text-[15px] font-semibold text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
          >
            {typeof totalPosts === "number"
              ? `All ${totalPosts} posts →`
              : "All posts →"}
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <li
              key={item.href}
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              <meta itemProp="position" content={String(index + 1)} />
              <BlogCard
                href={item.href}
                title={item.title}
                excerpt={item.excerpt}
                date={item.publishedAt}
                dateTime={item.dateTime}
                imageSrc={item.imageSrc}
                imageAlt={item.imageAlt}
                imageWidth={item.imageWidth}
                imageHeight={item.imageHeight}
                category={item.category}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
