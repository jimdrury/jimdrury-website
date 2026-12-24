import type { FC, ReactNode } from "react";
import { FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { Typography } from "@/components/typography";
import type { IconReference } from "@/lib/icon-ref";
import {
  CONTACT_PAGE_FIND_COPY,
  CONTACT_PAGE_FIND_HEADING,
  CONTACT_PAGE_INTRO,
} from "@/lib/site";

const CONTACT_SOCIALS: ReadonlyArray<{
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

export interface BodyCopyProps {
  children?: ReactNode;
  contactSocials?: boolean;
}

export const BodyCopy: FC<BodyCopyProps> = ({
  children,
  contactSocials = false,
}) => {
  return (
    <section className="w-full bg-[#001d29] py-12">
      <div className={`${HERO_CONTENT_INNER_CLASS} flex flex-col gap-6`}>
        {children ?? <Typography size="lg">{CONTACT_PAGE_INTRO}</Typography>}
        {contactSocials ? (
          <div className="flex flex-col gap-4">
            <Typography asChild size="2xl">
              <h3>{CONTACT_PAGE_FIND_HEADING}</h3>
            </Typography>
            <Typography size="lg">{CONTACT_PAGE_FIND_COPY}</Typography>
            <ul className="flex flex-col gap-4">
              {CONTACT_SOCIALS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-3 text-[#fffaf3] hover:text-[#ffbd78] focus-visible:focus-ring-sm"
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
        ) : null}
      </div>
    </section>
  );
};
