"use client";

import type { FC, ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  frameMatchesSelection,
  isPreviewSelection,
  type PreviewFrameId,
  type PreviewSelection,
} from "../../_helpers/preview-selection";
import { VariantPicker } from "../variant-picker/variant-picker";

export interface VariantPreviewFrame {
  id: PreviewFrameId;
  content: ReactNode;
}

export interface VariantPreviewProps {
  intro: ReactNode;
  frames: ReadonlyArray<VariantPreviewFrame>;
}

const readSelectionFromHash = (): PreviewSelection => {
  const hash = window.location.hash.replace(/^#/, "");
  return isPreviewSelection(hash) ? hash : "all";
};

export const VariantPreview: FC<VariantPreviewProps> = ({ intro, frames }) => {
  const [selection, setSelection] = useState<PreviewSelection>("all");

  useEffect(() => {
    setSelection(readSelectionFromHash());
    const onHashChange = () => {
      setSelection(readSelectionFromHash());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  const select = (next: PreviewSelection) => {
    setSelection(next);
    const url = new URL(window.location.href);
    url.hash = next === "all" ? "" : next;
    window.history.replaceState(null, "", url);
  };

  return (
    <div className="flex flex-col gap-10 pb-24">
      {intro}
      <VariantPicker value={selection} onChange={select} />
      <div className="flex flex-col gap-16">
        {frames.map((frame) =>
          frameMatchesSelection(frame.id, selection) ? (
            <div key={frame.id}>{frame.content}</div>
          ) : null,
        )}
      </div>
    </div>
  );
};
