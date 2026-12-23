import type { FC, ReactNode } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export interface AwardProps extends ComponentPropsWithoutChildren<"figure"> {
  year?: string;
  title: string;
  company?: string;
  children?: ReactNode;
}

export const Award: FC<AwardProps> = ({
  year,
  title,
  company,
  children,
  className,
  ...props
}) => {
  return (
    <figure
      className={cn("flex w-full flex-col gap-2", className)}
      itemScope
      itemType="https://schema.org/Thing"
      {...props}
    >
      <div aria-hidden className="h-px w-full bg-black/25" />
      {year ? (
        <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-bold text-black">
          {year}
        </p>
      ) : null}
      <figcaption
        itemProp="name"
        className="font-[family-name:var(--font-bricolage)] text-[22px] font-extrabold leading-[1.15] text-black"
      >
        {title}
      </figcaption>
      {company ? (
        <p className="font-[family-name:var(--font-instrument)] text-[15px] font-medium text-[#1d0000]">
          {company}
        </p>
      ) : null}
      {children ? (
        <div className="max-w-[70ch] text-pretty font-[family-name:var(--font-instrument)] text-sm leading-relaxed text-[#1d0000]">
          {children}
        </div>
      ) : null}
    </figure>
  );
};
