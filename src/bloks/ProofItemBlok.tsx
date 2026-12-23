import "server-only";
import type { FC } from "react";
import { type SbBlokData, storyblokEditable } from "@/storyblok/lib";

type ProofItemBlokData = SbBlokData & {
  label?: string;
  value?: string;
};

type ProofItemBlokProps = {
  blok: ProofItemBlokData;
};

export const ProofItemBlok: FC<ProofItemBlokProps> = ({ blok }) => {
  if (!blok.label || !blok.value) {
    return null;
  }

  return (
    <span {...storyblokEditable(blok)} className="sr-only">
      {blok.label} {blok.value}
    </span>
  );
};
