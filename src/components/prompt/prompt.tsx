import type { FC, ReactNode } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";
import { PromptCopyButton } from "./prompt-copy-button";

export interface PromptProps extends ComponentPropsWithoutChildren<"div"> {
  children: ReactNode;
  title?: string;
  copyText?: string;
}

export const Prompt: FC<PromptProps> = ({
  children,
  title,
  copyText,
  className,
  ...props
}) => {
  return (
    <div className={cn("max-w-prose", className)} {...props}>
      <figure
        className="min-w-0 flex-1 overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)]"
        data-prompt-title={title}
      >
        {(title || copyText) && (
          <figcaption className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-deep)] px-4 py-2 font-[family-name:var(--font-jetbrains)] text-sm font-semibold text-[var(--text-primary)]">
            <span className="truncate">&lt;{title}&gt;</span>
            {copyText ? <PromptCopyButton /> : null}
          </figcaption>
        )}
        <div
          data-prompt-copy-content=""
          className={cn(
            "prose prose-sm prose-invert max-w-none overflow-x-auto px-4 py-3 font-mono text-[var(--text-primary)]",
            "prose-headings:font-bold prose-headings:text-[var(--text-primary)]",
            "prose-p:my-2 prose-p:leading-relaxed prose-p:text-[var(--text-primary)]",
            "prose-strong:text-[var(--text-primary)] prose-em:text-[var(--text-primary)]",
            "prose-a:text-[var(--text-accent-aa)]",
            "prose-code:rounded prose-code:bg-[var(--bg-deep)] prose-code:px-1 prose-code:py-0.5 prose-code:text-xs prose-code:text-[var(--text-accent-aa)] prose-code:before:content-none prose-code:after:content-none",
            "prose-pre:rounded prose-pre:bg-[var(--bg-deep)] prose-pre:text-xs prose-pre:text-[var(--text-secondary)]",
            "prose-ul:my-2 prose-ol:my-2 prose-li:text-[var(--text-primary)] prose-li:marker:text-[var(--text-accent-aa)]",
          )}
        >
          {children}
        </div>
        {title && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-deep)] px-4 py-2 font-[family-name:var(--font-jetbrains)] text-sm font-semibold text-[var(--text-primary)]">
            &lt;/{title}&gt;
          </div>
        )}
      </figure>
    </div>
  );
};
