export const AURORA_TARGET_FPS = 30;
export const AURORA_FRAME_INTERVAL_MS = 1000 / AURORA_TARGET_FPS;

export type AuroraPlaybackInput = {
  reducedMotion: boolean;
  documentHidden: boolean;
  offscreen: boolean;
};

export const shouldUseStaticAuroraFrame = ({
  reducedMotion,
}: Pick<AuroraPlaybackInput, "reducedMotion">): boolean => {
  return reducedMotion;
};

export const shouldPauseAuroraLoop = ({
  reducedMotion,
  documentHidden,
  offscreen,
}: AuroraPlaybackInput): boolean => {
  return reducedMotion || documentHidden || offscreen;
};
