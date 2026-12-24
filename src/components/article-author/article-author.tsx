import Image from "next/image";
import type { FC } from "react";
import { cn } from "@/lib/utils";

export interface ArticleAuthorProps {
  className?: string;
  variant?: "rail" | "compact";
}

export const ArticleAuthor: FC<ArticleAuthorProps> = ({
  className,
  variant = "rail",
}) => {
  const isRail = variant === "rail";

  return (
    <div
      className={cn(
        "flex items-center",
        isRail ? "gap-3.5 pt-6" : "gap-3",
        className,
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full",
          isRail
            ? "size-[52px] bg-[var(--border-subtle)] p-px"
            : "size-10 md:size-11",
        )}
      >
        <Image
          src="/jim-portrait.jpg"
          alt=""
          width={isRail ? 50 : 44}
          height={isRail ? 50 : 44}
          sizes={isRail ? "52px" : "44px"}
          className={cn(
            "size-full object-cover",
            isRail ? "rounded-full" : undefined,
          )}
        />
      </div>
      <div className={cn("flex flex-col", isRail ? "gap-[3px]" : "gap-0.5")}>
        <p
          className={cn(
            "font-[family-name:var(--font-bricolage)] font-bold text-[var(--text-primary)]",
            isRail ? "text-[17px] leading-5" : "text-[16px] leading-5",
          )}
        >
          Jim Drury
        </p>
        <p className="font-[family-name:var(--font-instrument)] text-[14px] leading-[17px] text-[var(--text-muted)]">
          Head of Platform Innovation, VMO2
        </p>
      </div>
    </div>
  );
};
