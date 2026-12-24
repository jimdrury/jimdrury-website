import type { AuroraVariant } from "./aurora-background";

export const AURORA_VARIANTS: readonly AuroraVariant[] = [
  "hero",
  "band",
  "orange",
  "tonalOrange",
  "indigoOrange",
  "tealAmber",
  "indigoCopper",
];

export const resolveAuroraVariant = (
  value: unknown,
  fallback: AuroraVariant = "hero",
): AuroraVariant => {
  if (typeof value !== "string") {
    return fallback;
  }

  const trimmed = value.trim();
  return (AURORA_VARIANTS as readonly string[]).includes(trimmed)
    ? (trimmed as AuroraVariant)
    : fallback;
};
