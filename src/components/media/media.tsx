import type { FC, ReactNode } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export interface MediaProps extends ComponentPropsWithoutChildren<"figure"> {
  children: ReactNode;
  caption?: string;
}

export const Media: FC<MediaProps> = ({
  className,
  children,
  caption,
  ...props
}) => {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[12px] border border-[var(--border-subtle)]",
        className,
      )}
      {...props}
    >
      {children}
      {caption && (
        <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm font-semibold text-[var(--text-secondary)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
