export const AURORA_TARGET_FPS = 30;
export const AURORA_FRAME_INTERVAL_MS = 1000 / AURORA_TARGET_FPS;
export const AURORA_MAX_DPR = 1.5;

export const getAuroraCanvasDpr = (devicePixelRatio: number): number => {
  const dpr = Number.isFinite(devicePixelRatio) ? devicePixelRatio : 1;
  return Math.min(Math.max(dpr, 1), AURORA_MAX_DPR);
};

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
