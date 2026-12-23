type LoseContextExtension = {
  loseContext: () => void;
  restoreContext: () => void;
};

const loseContextExtensions = new WeakMap<
  HTMLCanvasElement,
  LoseContextExtension
>();

const cacheLoseContextExtension = (
  canvas: HTMLCanvasElement,
  gl: WebGLRenderingContext,
): void => {
  if (gl.isContextLost()) {
    return;
  }
  const extension = gl.getExtension(
    "WEBGL_lose_context",
  ) as LoseContextExtension | null;
  if (extension) {
    loseContextExtensions.set(canvas, extension);
  }
};

export const getCanvasWebGLContext = (
  canvas: HTMLCanvasElement,
  attributes?: WebGLContextAttributes,
): WebGLRenderingContext | null => {
  const gl = canvas.getContext("webgl", attributes);
  if (gl) {
    cacheLoseContextExtension(canvas, gl);
  }
  return gl;
};

export const loseCanvasWebGLContext = (canvas: HTMLCanvasElement): void => {
  const cached = loseContextExtensions.get(canvas);
  if (cached) {
    cached.loseContext();
    return;
  }

  const gl = canvas.getContext("webgl");
  if (!gl || gl.isContextLost()) {
    return;
  }
  cacheLoseContextExtension(canvas, gl);
  loseContextExtensions.get(canvas)?.loseContext();
};

export const restoreCanvasWebGLContext = (
  canvas: HTMLCanvasElement,
): boolean => {
  const gl = canvas.getContext("webgl");
  if (gl && !gl.isContextLost()) {
    cacheLoseContextExtension(canvas, gl);
    return true;
  }

  loseContextExtensions.get(canvas)?.restoreContext();
  return false;
};
