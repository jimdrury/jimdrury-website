export const AURORA_TARGET_FPS = 30;
export const AURORA_FRAME_INTERVAL_MS = 1000 / AURORA_TARGET_FPS;

export type AuroraPlaybackInput = {
  reducedMotion: boolean;
  documentHidden: boolean;
  offscreen: boolean;
  lowPower: boolean;
};

export const shouldUseStaticAuroraFrame = ({
  reducedMotion,
  lowPower,
}: Pick<AuroraPlaybackInput, "reducedMotion" | "lowPower">): boolean => {
  return reducedMotion || lowPower;
};

export const shouldPauseAuroraLoop = ({
  reducedMotion,
  documentHidden,
  offscreen,
  lowPower,
}: AuroraPlaybackInput): boolean => {
  return reducedMotion || documentHidden || offscreen || lowPower;
};

export const isLowPowerAuroraClient = (input: {
  saveData?: boolean;
  hardwareConcurrency?: number;
  viewportWidth?: number;
}): boolean => {
  if (input.saveData) {
    return true;
  }

  if (
    typeof input.hardwareConcurrency === "number" &&
    input.hardwareConcurrency > 0 &&
    input.hardwareConcurrency <= 4
  ) {
    return true;
  }

  return typeof input.viewportWidth === "number" && input.viewportWidth < 768;
};
