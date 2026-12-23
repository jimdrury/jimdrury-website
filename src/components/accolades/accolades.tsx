import type { FC, ReactNode } from "react";
import { AuroraBackground } from "@/components/aurora-background";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { cn } from "@/lib/utils";

export interface AccoladesProps
  extends ComponentPropsWithoutChildren<"section"> {
  title?: string;
  children?: ReactNode;
}

export const Accolades: FC<AccoladesProps> = ({
  title = "RECOGNITION / AWARDS",
  children,
  className,
  ...props
}) => {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden bg-[var(--action-primary-active)] py-14 text-black",
        className,
      )}
      {...props}
    >
      <AuroraBackground variant="orange" />
      <div
        className={cn(
          "relative z-10 flex flex-col gap-7",
          HERO_CONTENT_INNER_CLASS,
        )}
      >
        <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-bold tracking-[1.4px] text-black">
          {title}
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
          {children}
        </div>
      </div>
    </section>
  );
};
