import type { FC } from "react";
import { FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { PageHeader } from "@/components/page-header";
import { Typography } from "@/components/typography";
import type { IconReference } from "@/lib/icon-ref";
import { CONTACT_PAGE_DESCRIPTION, CONTACT_PAGE_TITLE } from "@/lib/site";

const CONTACT_LINKS: ReadonlyArray<{
  href: string;
  label: string;
  Icon: IconReference;
}> = [
  {
    href: "https://github.com/jimdrury",
    label: "GitHub",
    Icon: SiGithub,
  },
  {
    href: "https://www.linkedin.com/in/jimdrury",
    label: "LinkedIn",
    Icon: FaLinkedinIn,
  },
  {
    href: "https://x.com/jim_drury",
    label: "Twitter",
    Icon: SiX,
  },
  {
    href: "https://www.youtube.com/@jim_drury",
    label: "YouTube",
    Icon: FaYoutube,
  },
];

export const ContactPage: FC = () => {
  return (
    <main id="main">
      <PageHeader
        eyebrow="CONTACT"
        title={CONTACT_PAGE_TITLE}
        subtitle={CONTACT_PAGE_DESCRIPTION}
      />
      <section className="w-full bg-[var(--bg-deep)] py-12">
        <div className={HERO_CONTENT_INNER_CLASS}>
          <ul className="flex flex-col gap-4">
            {CONTACT_LINKS.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 text-[var(--text-primary)] hover:text-[var(--text-accent-aa)] focus-visible:focus-ring-sm"
                >
                  <Icon className="size-5" aria-hidden />
                  <Typography asChild size="lg">
                    <span>{label}</span>
                  </Typography>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};
