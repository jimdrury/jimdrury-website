import Link from "next/link";
import type { FC } from "react";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { Typography } from "@/components/typography";

export const ArticleEndCta: FC = () => {
  return (
    <section className="w-full bg-[var(--bg-deep)] py-10">
      <div className={HERO_CONTENT_INNER_CLASS}>
        <Typography size="lg">
          Got a conference, meetup or workshop that could do with a bit of this?{" "}
          <Link
            href="/contact"
            className="text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
          >
            Invite me to speak
          </Link>
          , or come and argue with me on{" "}
          <a
            href="https://x.com/jim_drury"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--text-accent-aa)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
          >
            Twitter
          </a>
          .
        </Typography>
      </div>
    </section>
  );
};
