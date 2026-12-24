export const PREVIEW_SELECTIONS = [
  { id: "all", label: "Show all" },
  { id: "baseline", label: "Baseline" },
  { id: "a", label: "Variant A" },
  { id: "b", label: "Variant B" },
  { id: "c", label: "Variant C" },
  { id: "c-home", label: "C · Home / About" },
  { id: "c-projects", label: "C · Projects" },
  { id: "c-contact", label: "C · Contact" },
  { id: "d", label: "Variant D" },
] as const;

export type PreviewSelection = (typeof PREVIEW_SELECTIONS)[number]["id"];

export type PreviewFrameId = Exclude<PreviewSelection, "all" | "c">;

export const isPreviewSelection = (
  value: string,
): value is PreviewSelection => {
  return PREVIEW_SELECTIONS.some((selection) => selection.id === value);
};

export const frameMatchesSelection = (
  frameId: PreviewFrameId,
  selection: PreviewSelection,
): boolean => {
  switch (selection) {
    case "all":
      return true;
    case "c":
      return (
        frameId === "c-home" ||
        frameId === "c-projects" ||
        frameId === "c-contact"
      );
    case "baseline":
    case "a":
    case "b":
    case "c-home":
    case "c-projects":
    case "c-contact":
    case "d":
      return frameId === selection;
    default: {
      const exhaustive: never = selection;
      return exhaustive;
    }
  }
};
