import { Slot } from "@radix-ui/react-slot";
import type { FC, ReactNode } from "react";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export interface HeaderProps extends ComponentPropsWithoutChildren<"header"> {
  children?: ReactNode;
}

export const Header: FC<HeaderProps> = ({ className, children, ...props }) => {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-[var(--bg-void)]/90 backdrop-blur-md",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex h-14 items-center justify-between gap-2 md:h-[76px] md:gap-3 duo:h-16 lg:h-[76px]",
          HERO_CONTENT_INNER_CLASS,
        )}
      >
        {children}
      </div>
    </header>
  );
};

export interface HeaderLogoProps extends ComponentPropsWithoutChildren<"a"> {
  children?: ReactNode;
  asChild?: boolean;
}

export const HeaderLogo: FC<HeaderLogoProps> = ({
  asChild,
  className,
  children,
  href,
  ...props
}) => {
  const Comp = asChild ? Slot : href ? "a" : "span";
  return (
    <Comp
      href={asChild || !href ? undefined : href}
      className={cn(
        "inline-flex items-baseline font-[family-name:var(--font-bricolage)] text-[16px] font-extrabold tracking-[-0.3px] text-[var(--text-primary)] focus-visible:focus-ring md:text-[22px] md:tracking-[-0.5px]",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
};

export interface HeaderNavProps extends ComponentPropsWithoutChildren<"nav"> {
  children?: ReactNode;
}

export const HeaderNav: FC<HeaderNavProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <nav className={className} {...props}>
      <ul className="flex items-center gap-2 md:gap-8">{children}</ul>
    </nav>
  );
};

export interface HeaderNavLinkProps extends ComponentPropsWithoutChildren<"a"> {
  children?: ReactNode;
  asChild?: boolean;
  active?: boolean;
}

export const HeaderNavLink: FC<HeaderNavLinkProps> = ({
  asChild,
  active,
  className,
  children,
  ...props
}) => {
  const Comp = asChild ? Slot : "a";
  return (
    <li className="list-none">
      <Comp
        className={cn(
          "inline-flex items-center border-b-2 pb-1 font-[family-name:var(--font-instrument)] text-[15px] focus-visible:focus-ring-sm md:text-[16px]",
          active
            ? "border-[var(--action-primary)] font-semibold text-[var(--text-primary)]"
            : "border-transparent font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
          className,
        )}
        aria-current={active ? "page" : undefined}
        {...props}
      >
        {children}
      </Comp>
    </li>
  );
};

export interface HeaderCtaProps extends ComponentPropsWithoutChildren<"a"> {
  children?: ReactNode;
  asChild?: boolean;
  active?: boolean;
}

export const HeaderCta: FC<HeaderCtaProps> = ({
  asChild,
  active,
  className,
  children,
  ...props
}) => {
  return (
    <HeaderNavLink
      asChild={asChild}
      active={active}
      className={className}
      {...props}
    >
      {children}
    </HeaderNavLink>
  );
};
