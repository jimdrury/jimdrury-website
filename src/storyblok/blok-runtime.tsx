import "server-only";
import type { FC } from "react";
import type { BlokRendererProps, RichTextProps } from "@/storyblok/lib";

type BlokRuntime = {
  BlokRenderer: FC<BlokRendererProps>;
  RichText: FC<RichTextProps>;
};

let blokRuntime: BlokRuntime | null = null;

const getBlokRuntime = (): BlokRuntime => {
  if (!blokRuntime) {
    throw new Error("Storyblok blok runtime is not registered.");
  }

  return blokRuntime;
};

export const registerBlokRuntime = (runtime: BlokRuntime): void => {
  blokRuntime = runtime;
};

export const resetBlokRuntime = (): void => {
  blokRuntime = null;
};

export const BlokRenderer: FC<BlokRendererProps> = (props) => {
  const RuntimeBlokRenderer = getBlokRuntime().BlokRenderer;
  return <RuntimeBlokRenderer {...props} />;
};

export const RichText: FC<RichTextProps> = (props) => {
  const RuntimeRichText = getBlokRuntime().RichText;
  return <RuntimeRichText {...props} />;
};
