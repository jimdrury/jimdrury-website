import type { FC } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiX } from "react-icons/si";
import { cn } from "@/lib/utils";
import { ArticleShareButton } from "./article-share-button";

export interface ArticleShareProps {
  className?: string;
  title: string;
  url: string;
  variant?: "rail" | "compact";
}

const shareActionClassName =
  "rounded-[6px] bg-[var(--border-subtle)] p-px focus-visible:focus-ring-sm";

const shareActionInnerClassName =
  "flex size-9 items-center justify-center rounded-[5px] bg-[var(--bg-canvas)] text-[var(--text-primary)]";

export const ArticleShare: FC<ArticleShareProps> = ({
  className,
  title,
  url,
  variant = "rail",
}) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const isRail = variant === "rail";

  return (
    <div
      className={cn(
        isRail
          ? "mt-[22px] flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-[18px]"
          : "flex items-center",
        className,
      )}
    >
      {isRail ? (
        <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold uppercase leading-[18px] tracking-[1.4px] text-[var(--text-muted)]">
          SHARE POST
        </p>
      ) : null}
      <div className={cn("flex", isRail ? "gap-2.5" : "gap-2")}>
        <a
          href={`https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Share on Twitter"
          className={shareActionClassName}
        >
          <span className={shareActionInnerClassName}>
            <SiX className="size-4" aria-hidden />
          </span>
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Share on LinkedIn"
          className={shareActionClassName}
        >
          <span className={shareActionInnerClassName}>
            <FaLinkedinIn className="size-4" aria-hidden />
          </span>
        </a>
        <ArticleShareButton title={title} url={url} />
      </div>
    </div>
  );
};
