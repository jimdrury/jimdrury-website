"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { FC } from "react";
import { SiX } from "react-icons/si";
import { HeaderNavLink } from "./header";

const links = [
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const isActivePath = (pathname: string, href: string): boolean => {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};

export const HeaderNavLinks: FC = () => {
  const pathname = usePathname();

  return (
    <>
      {links.map(({ href, label }) => (
        <HeaderNavLink key={href} asChild active={isActivePath(pathname, href)}>
          <Link href={href}>{label}</Link>
        </HeaderNavLink>
      ))}
      <li className="list-none">
        <a
          href="https://x.com/jim_drury"
          target="_blank"
          rel="noreferrer"
          aria-label="X (@jim_drury)"
          className="inline-flex items-center border-b-2 border-transparent pb-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:focus-ring-sm"
        >
          <SiX className="size-4" aria-hidden />
        </a>
      </li>
    </>
  );
};
