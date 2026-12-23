import "server-only";
import type { FC } from "react";
import { SummaryTrio } from "@/components/summary-trio";
import { type SbBlokData, storyblokEditable } from "@/storyblok/lib";

type SummaryTrioBlokData = SbBlokData & {
  title?: string;
  recognition?: string;
  speaking?: string;
  career?: string;
};

type SummaryTrioBlokProps = {
  blok: SummaryTrioBlokData;
};

const splitLines = (value: string | undefined): string[] => {
  return (value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
};

export const SummaryTrioBlok: FC<SummaryTrioBlokProps> = ({ blok }) => {
  const recognition = splitLines(blok.recognition);
  const speaking = splitLines(blok.speaking);
  const career = splitLines(blok.career);

  if (
    recognition.length === 0 &&
    speaking.length === 0 &&
    career.length === 0
  ) {
    return null;
  }

  return (
    <SummaryTrio
      {...storyblokEditable(blok)}
      title={blok.title?.trim() || undefined}
      recognition={recognition}
      speaking={speaking}
      career={career}
    />
  );
};
