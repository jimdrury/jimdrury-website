"use client";

import type { FC } from "react";
import { cn } from "@/lib/utils";
import {
  PREVIEW_SELECTIONS,
  type PreviewSelection,
} from "../../_helpers/preview-selection";

export interface VariantPickerProps {
  value: PreviewSelection;
  onChange: (value: PreviewSelection) => void;
}

export const VariantPicker: FC<VariantPickerProps> = ({ value, onChange }) => {
  return (
    <div className="sticky top-14 z-40 border-y border-[#16616e] bg-[#000f1b]/95 backdrop-blur-md md:top-[76px]">
      <fieldset className="mx-auto flex w-full max-w-[1440px] flex-wrap gap-2 px-5 py-3 md:px-10">
        <legend className="sr-only">Aurora variant</legend>
        {PREVIEW_SELECTIONS.map((selection) => {
          const selected = selection.id === value;
          return (
            <button
              key={selection.id}
              type="button"
              aria-pressed={selected}
              className={cn(
                "min-h-11 rounded-full border px-3 py-2 font-[family-name:var(--font-jetbrains)] text-[12px] font-semibold tracking-[1.2px] focus-visible:focus-ring-sm",
                selected
                  ? "border-[#fe6700] bg-[#fe6700] text-[#000f1b]"
                  : "border-[#16616e] bg-transparent text-[#fffaf3] hover:border-[#ffbd78] hover:text-[#ffbd78]",
              )}
              onClick={() => {
                onChange(selection.id);
              }}
            >
              {selection.label}
            </button>
          );
        })}
      </fieldset>
    </div>
  );
};
