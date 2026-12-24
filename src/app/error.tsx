"use client";

import NextLink from "next/link";
import { type FC, useEffect } from "react";
import { Button } from "@/components/button";

type ErrorProps = {
  error: globalThis.Error & { digest?: string };
  retry: () => void;
};

const ErrorPage: FC<ErrorProps> = ({ error, retry }) => {
  useEffect(() => {
    console.error("Route error", {
      digest: error.digest,
      message: error.message,
    });
  }, [error]);

  return (
    <main
      id="main"
      className="flex min-h-svh flex-col items-center justify-center px-6 py-24 text-center"
    >
      <span className="mb-6 inline-flex items-center rounded-[8px] bg-[var(--action-primary)] px-4 py-2 text-sm font-bold text-black">
        503
      </span>

      <h1 className="font-[family-name:var(--font-bricolage)] text-4xl font-extrabold tracking-tight text-[var(--text-headline)] sm:text-5xl">
        Temporarily unavailable
      </h1>

      <p className="mt-4 max-w-md text-lg text-[var(--text-secondary)]">
        This page couldn&apos;t be loaded right now. Please try again in a
        moment.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button type="button" onClick={() => retry()}>
          Try again
        </Button>
        <Button asChild variant="secondary">
          <NextLink href="/">Back to home</NextLink>
        </Button>
      </div>
    </main>
  );
};

export default ErrorPage;
