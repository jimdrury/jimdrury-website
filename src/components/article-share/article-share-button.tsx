"use client";

import type { FC } from "react";
import { useEffect, useState } from "react";
import { FaCheck, FaShareAlt } from "react-icons/fa";

export interface ArticleShareButtonProps {
  title: string;
  url: string;
}

const copyText = async (value: string): Promise<void> => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
};

const isAbortError = (error: unknown): boolean => {
  return error instanceof DOMException && error.name === "AbortError";
};

export const ArticleShareButton: FC<ArticleShareButtonProps> = ({
  title,
  url,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCopied(false);
    }, 2000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [copied]);

  const handleClick = async (): Promise<void> => {
    const shareUrl = url || window.location.href;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url: shareUrl });
        return;
      } catch (error) {
        if (isAbortError(error)) {
          return;
        }
      }
    }

    try {
      await copyText(shareUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      className="cursor-pointer rounded-[6px] bg-[var(--border-subtle)] p-px focus-visible:focus-ring-sm"
      aria-label={copied ? "Copied" : "Share"}
      aria-live="polite"
    >
      <span className="flex size-9 items-center justify-center rounded-[5px] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {copied ? (
          <FaCheck className="size-4" aria-hidden />
        ) : (
          <FaShareAlt className="size-4" aria-hidden />
        )}
      </span>
    </button>
  );
};
