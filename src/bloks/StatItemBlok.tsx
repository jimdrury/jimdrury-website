import "server-only";
import type { FC } from "react";
import { type SbBlokData, storyblokEditable } from "@/storyblok/lib";

type StatItemBlokData = SbBlokData & {
  value?: string;
  label?: string;
};

type StatItemBlokProps = {
  blok: StatItemBlokData;
};

export const StatItemBlok: FC<StatItemBlokProps> = ({ blok }) => {
  if (!blok.value || !blok.label) {
    return null;
  }

  return (
    <div
      {...storyblokEditable(blok)}
      className="flex w-full flex-col gap-1.5 md:w-[290px]"
    >
      <p className="font-[family-name:var(--font-bricolage)] text-[40px] font-extrabold tracking-[-1px] text-[var(--text-headline)]">
        {blok.value}
      </p>
      <p className="font-[family-name:var(--font-instrument)] text-[15px] text-[var(--text-secondary)]">
        {blok.label}
      </p>
    </div>
  );
};
