import type { FC } from "react";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export interface SummaryTrioProps
  extends ComponentPropsWithoutChildren<"section"> {
  title?: string;
  recognition: string[];
  speaking: string[];
  career: string[];
}

const COLUMNS: ReadonlyArray<{
  key: "recognition" | "speaking" | "career";
  heading: string;
}> = [
  { key: "recognition", heading: "RECOGNITION" },
  { key: "speaking", heading: "SPEAKING" },
  { key: "career", heading: "CAREER" },
];

export const SummaryTrio: FC<SummaryTrioProps> = ({
  title = "ON STAGE, AWARDS & CAREER",
  recognition,
  speaking,
  career,
  className,
  ...props
}) => {
  const items = { recognition, speaking, career };

  return (
    <section
      className={cn(
        "w-full bg-[var(--bg-deep)] py-14 duo:py-8 lg:py-[72px]",
        className,
      )}
      {...props}
    >
      <div className={cn("flex flex-col gap-8", HERO_CONTENT_INNER_CLASS)}>
        <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold tracking-[1.4px] text-[var(--text-accent-aa)]">
          {title}
        </p>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {COLUMNS.map((column) => (
            <div key={column.key} className="flex flex-col gap-4">
              <div
                aria-hidden
                className="h-px w-full bg-[var(--border-subtle)]"
              />
              <h2 className="font-[family-name:var(--font-jetbrains)] text-[14px] font-bold tracking-[1.4px] text-[var(--text-headline)]">
                {column.heading}
              </h2>
              <ul className="flex flex-col gap-3">
                {items[column.key].map((item) => (
                  <li
                    key={item}
                    className="font-[family-name:var(--font-instrument)] text-[16px] leading-[1.45] text-[var(--text-primary)]"
                    {...(column.key === "recognition"
                      ? {
                          itemScope: true,
                          itemType: "https://schema.org/Thing",
                          itemProp: "award",
                        }
                      : {})}
                  >
                    {column.key === "recognition" ? (
                      <span itemProp="name">{item}</span>
                    ) : (
                      item
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
