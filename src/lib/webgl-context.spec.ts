import { describe, expect, it, vi } from "vitest";
import {
  getCanvasWebGLContext,
  loseCanvasWebGLContext,
  restoreCanvasWebGLContext,
} from "./webgl-context";

describe("webgl-context", () => {
  it("restores a lost context with the extension cached while it was active", () => {
    const loseContext = vi.fn();
    const restoreContext = vi.fn();
    let lost = false;
    const gl = {
      isContextLost: () => lost,
      getExtension: () => (lost ? null : { loseContext, restoreContext }),
    };
    const canvas = document.createElement("canvas");
    vi.spyOn(canvas, "getContext").mockReturnValue(
      gl as unknown as WebGLRenderingContext,
    );

    getCanvasWebGLContext(canvas);
    lost = true;
    loseContext.mockImplementation(() => {
      lost = true;
    });

    loseCanvasWebGLContext(canvas);
    expect(loseContext).toHaveBeenCalledOnce();

    expect(restoreCanvasWebGLContext(canvas)).toBe(false);
    expect(restoreContext).toHaveBeenCalledOnce();
  });
});
