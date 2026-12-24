import Link from "next/link";
import type { FC } from "react";
import { FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import type { IconReference } from "@/lib/icon-ref";
import { cn } from "@/lib/utils";

export interface SiteFooterSocialLink {
  href: string;
  label: string;
  network?: "github" | "linkedin" | "twitter" | "youtube";
}

export interface SiteFooterLink {
  href: string;
  label: string;
}

export interface SiteFooterProps
  extends ComponentPropsWithoutChildren<"footer"> {
  currentYear: number;
  footerLinks?: ReadonlyArray<SiteFooterLink>;
  socialLinks?: ReadonlyArray<SiteFooterSocialLink>;
}

const DEFAULT_FOOTER_LINKS: ReadonlyArray<SiteFooterLink> = [
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
  { href: "/legal/privacy-policy", label: "Privacy Policy" },
];

const SOCIAL_LINKS: ReadonlyArray<SiteFooterSocialLink> = [
  {
    href: "https://www.linkedin.com/in/jimdrury",
    label: "LinkedIn",
    network: "linkedin",
  },
  {
    href: "https://x.com/jim_drury",
    label: "Twitter",
    network: "twitter",
  },
  {
    href: "https://github.com/jimdrury",
    label: "GitHub",
    network: "github",
  },
];

const iconForSocial = (
  link: SiteFooterSocialLink,
): IconReference | undefined => {
  if (link.network === "linkedin" || link.href.includes("linkedin.com")) {
    return FaLinkedinIn;
  }

  if (link.network === "twitter" || link.href.includes("x.com/jim_drury")) {
    return SiX;
  }

  if (link.network === "github" || link.href.includes("github.com")) {
    return SiGithub;
  }

  if (link.network === "youtube" || link.href.includes("youtube.com")) {
    return FaYoutube;
  }

  return undefined;
};

const socialAriaLabel = (link: SiteFooterSocialLink): string => {
  if (link.network === "twitter" || link.href.includes("x.com/jim_drury")) {
    return "Twitter (@jim_drury)";
  }

  return link.label;
};

export const SiteFooter: FC<SiteFooterProps> = ({
  className,
  currentYear,
  footerLinks = DEFAULT_FOOTER_LINKS,
  socialLinks,
  ...props
}) => {
  const resolvedSocials = (
    socialLinks?.length ? socialLinks : SOCIAL_LINKS
  ).flatMap((link) => {
    const Icon = iconForSocial(link);
    if (!Icon) {
      return [];
    }

    return [{ ...link, Icon }];
  });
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
            {footerLinks.map((link, index) => (
              <span key={link.href}>
                {index > 0 ? (
                  <>
                    {" "}
                    <span aria-hidden className="px-1">
                      /
                    </span>{" "}
                  </>
                ) : null}
                <Link
                  href={link.href}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
        <nav aria-label="Social links">
          <ul className="flex flex-wrap items-center gap-4">
            {resolvedSocials.map(({ href, label, Icon }) => (
              <li key={href} className="list-none">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={socialAriaLabel({ href, label })}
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
