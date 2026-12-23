import type { FC, ReactNode } from "react";
import type { ComponentPropsWithoutChildren } from "@/lib/component-props";
import { ON_ACTION_PRIMARY_CLASSNAME } from "@/lib/on-action-primary";
import { cn } from "@/lib/utils";

export type BoxSpacing = "none" | "xs" | "sm" | "md" | "lg" | "xl";
export type BoxBackgroundColour =
  "none" | "white" | "light_grey" | "dark" | "black" | "yellow" | "blue";
export type BoxTextColour = "default" | "black" | "white";

export interface BoxProps extends ComponentPropsWithoutChildren<"div"> {
  children?: ReactNode;
  padding?: BoxSpacing;
  margin?: BoxSpacing;
  backgroundColour?: BoxBackgroundColour;
  textColour?: BoxTextColour;
}

const paddingClasses: Record<BoxSpacing, string> = {
  none: "p-0",
  xs: "p-2",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
  xl: "p-12",
};

const marginClasses: Record<BoxSpacing, string> = {
  none: "m-0 mb-6",
  xs: "m-2",
  sm: "m-4",
  md: "m-6",
  lg: "m-8",
  xl: "m-12",
};

const backgroundColourClasses: Record<BoxBackgroundColour, string> = {
  none: "",
  white: "bg-[var(--bg-card)]",
  light_grey: "bg-[var(--bg-deep)]",
  dark: "bg-[var(--bg-canvas)]",
  black: "bg-[var(--bg-void)]",
  yellow: ON_ACTION_PRIMARY_CLASSNAME,
  blue: "bg-[var(--bg-subtle)]",
};

const textColourClasses: Record<BoxTextColour, string> = {
  default: "",
  black: "text-black",
  white: "text-white",
};

export const Box: FC<BoxProps> = ({
  children,
  className,
  padding = "md",
  margin = "none",
  backgroundColour = "none",
  textColour = "default",
  ...props
}) => {
  const resolvedTextColour =
    backgroundColour === "yellow" ? "default" : textColour;

  return (
    <div
      className={cn(
        "rounded-[12px] border border-[var(--border-subtle)]",
        "[&_:is(h1,h2,h3,h4,h5,h6)]:mb-4 [&_:is(h1,h2,h3,h4,h5,h6)]:font-bold",
        paddingClasses[padding],
        marginClasses[margin],
        backgroundColourClasses[backgroundColour],
        textColourClasses[resolvedTextColour],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};
