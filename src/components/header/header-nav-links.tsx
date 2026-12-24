"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { FC } from "react";
import { SiX } from "react-icons/si";
import { HeaderNavLink } from "./header";

const DEFAULT_LINKS = [
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
] as const;

export interface HeaderNavLinksProps {
  links?: ReadonlyArray<{ href: string; label: string }>;
}

const isActivePath = (pathname: string, href: string): boolean => {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};

export const HeaderNavLinks: FC<HeaderNavLinksProps> = ({
  links = DEFAULT_LINKS,
}) => {
  const pathname = usePathname();

  return (
    <>
      {links
        .filter((link) => link.href !== "/contact")
        .map(({ href, label }) => (
          <HeaderNavLink
            key={href}
            asChild
            active={isActivePath(pathname, href)}
          >
            <Link href={href}>{label}</Link>
          </HeaderNavLink>
        ))}
      <li className="list-none">
        <a
          href="https://x.com/jim_drury"
          target="_blank"
          rel="noreferrer"
          aria-label="Twitter (@jim_drury)"
          className="inline-flex items-center border-b-2 border-transparent pb-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
        >
          <SiX className="size-4" aria-hidden />
        </a>
      </li>
    </>
  );
};
