import Link from "next/link";
import type { FC } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import type { IconReference } from "@/lib/icon-ref";
import { cn } from "@/lib/utils";

export interface SiteFooterProps
  extends ComponentPropsWithoutChildren<"footer"> {
  currentYear: number;
}

const SOCIAL_LINKS: ReadonlyArray<{
  href: string;
  label: string;
  Icon: IconReference;
}> = [
  {
    href: "https://www.linkedin.com/in/jimdrury",
    label: "LinkedIn",
    Icon: FaLinkedinIn,
  },
  {
    href: "https://x.com/jim_drury",
    label: "Twitter (@jim_drury)",
    Icon: SiX,
  },
  {
    href: "https://github.com/jimdrury",
    label: "GitHub",
    Icon: SiGithub,
  },
];

export const SiteFooter: FC<SiteFooterProps> = ({
  className,
  currentYear,
  ...props
}) => {
  return (
    <footer
      className={cn("relative bg-[var(--bg-void)] py-10 md:py-12", className)}
      {...props}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-[var(--border-subtle)]"
      />
      <div
        className={cn(
          "flex flex-col gap-8 md:flex-row md:items-center md:justify-between",
          HERO_CONTENT_INNER_CLASS,
        )}
      >
        <div className="flex flex-col gap-2">
          <p className="font-[family-name:var(--font-bricolage)] text-[20px] font-extrabold text-[var(--text-primary)]">
            JIMDRURY
            <span className="text-[22px] text-[var(--text-headline)]">.</span>
          </p>
          <p className="font-[family-name:var(--font-instrument)] text-sm text-[var(--text-secondary)]">
            Speaker, Creator, Strategist & Technologist.
          </p>
          <p className="font-[family-name:var(--font-instrument)] text-sm text-[var(--text-muted)]">
            © {currentYear} Jim Drury{" "}
            <span aria-hidden className="px-1">
              /
            </span>{" "}
            <Link
              href="/projects"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
            >
              Projects
            </Link>{" "}
            <span aria-hidden className="px-1">
              /
            </span>{" "}
            <Link
              href="/contact"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
            >
              Contact
            </Link>{" "}
            <span aria-hidden className="px-1">
              /
            </span>{" "}
            <Link
              href="/legal/privacy-policy"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
        <nav aria-label="Social links">
          <ul className="flex flex-wrap items-center gap-4">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <li key={href} className="list-none">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center text-[var(--text-primary)] hover:text-[var(--text-accent-aa)] focus-visible:focus-ring-sm"
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};
